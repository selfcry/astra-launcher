use anyhow::{bail, Context, Result};
use serde::Serialize;
use std::io::Read;
use std::path::{Path, PathBuf};
use tauri::Manager;

const MAX_FILES: usize = 100_000;
const MAX_BYTES: u64 = 20 * 1024 * 1024 * 1024;

#[derive(Serialize)]
pub struct Backup {
    id: String,
    created: u64,
}

fn nonce() -> Result<String> {
    Ok(std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)?
        .as_nanos()
        .to_string())
}
fn valid_id(id: &str) -> bool {
    !id.is_empty() && id.len() <= 32 && id.bytes().all(|c| c.is_ascii_digit())
}
fn inventory(root: &Path) -> Result<Vec<PathBuf>> {
    let mut pending = vec![root.to_path_buf()];
    let mut entries = vec![];
    let mut bytes = 0u64;
    while let Some(path) = pending.pop() {
        let relative = path.strip_prefix(root)?;
        if relative.components().count() > 64 {
            bail!("Слишком глубокая структура папок");
        }
        let meta = std::fs::symlink_metadata(&path)?;
        if meta.file_type().is_symlink() || (!meta.is_file() && !meta.is_dir()) {
            bail!(
                "Резервная копия не поддерживает ссылки и специальные файлы: {}",
                path.display()
            );
        }
        if meta.is_dir() {
            for entry in std::fs::read_dir(&path)? {
                pending.push(entry?.path());
                if entries.len() + pending.len() >= MAX_FILES {
                    bail!("Превышен лимит файлов резервной копии");
                }
            }
        } else {
            bytes = bytes
                .checked_add(meta.len())
                .context("Размер файлов слишком велик")?;
        }
        if entries.len() + pending.len() >= MAX_FILES || bytes > MAX_BYTES {
            bail!("Лимит одной копии: 100 000 файлов и папок, 20 ГБ");
        }
        entries.push(relative.to_path_buf());
    }
    entries.sort();
    Ok(entries)
}
fn copy_tree(source: &Path, target: &Path) -> Result<()> {
    let entries = inventory(source)?;
    std::fs::create_dir(target)?;
    for relative in entries {
        let source = source.join(&relative);
        let target = target.join(relative);
        let meta = std::fs::symlink_metadata(&source)?;
        if meta.is_dir() {
            std::fs::create_dir_all(target)?;
        } else if meta.file_type().is_file() {
            let mut input = std::fs::File::open(source)?.take(meta.len().saturating_add(1));
            let mut output = std::fs::OpenOptions::new()
                .create_new(true)
                .write(true)
                .open(target)?;
            let copied = std::io::copy(&mut input, &mut output)?;
            if copied != meta.len() {
                bail!("Размер файла изменился во время копирования");
            }
            output.sync_all()?;
        } else {
            bail!("Файл изменился во время копирования");
        }
    }
    Ok(())
}
fn create_at(root: &Path, profile_id: &str) -> Result<String> {
    let source = root.join("instances").join(profile_id);
    if !source.is_dir() {
        bail!("Игровая папка ещё не создана. Сначала запустите профиль.");
    }
    let archive = root.join("backups").join(profile_id);
    std::fs::create_dir_all(&archive)?;
    let id = nonce()?;
    let pending = archive.join(format!("{id}.pending"));
    copy_tree(&source, &pending)?;
    std::fs::rename(pending, archive.join(&id))?;
    Ok(id)
}
fn restore_at(root: &Path, profile_id: &str, id: &str) -> Result<String> {
    if !valid_id(id) {
        bail!("Некорректный ID резервной копии");
    }
    let archive = root.join("backups").join(profile_id);
    let source = archive.join(id);
    let instances = root.join("instances");
    std::fs::create_dir_all(&instances)?;
    let stamp = nonce()?;
    let pending = instances.join(format!(".restore-{stamp}"));
    copy_tree(&source, &pending)?;
    let destination = instances.join(profile_id);
    let previous = archive.join(&stamp);
    let existed = destination.exists();
    if existed {
        if std::fs::symlink_metadata(&destination)?
            .file_type()
            .is_symlink()
        {
            bail!("Игровая папка является ссылкой");
        }
        std::fs::rename(&destination, &previous)?;
    }
    if let Err(error) = std::fs::rename(&pending, &destination) {
        if existed {
            std::fs::rename(&previous, &destination)
                .context("Не удалось вернуть предыдущую папку")?;
        }
        return Err(error.into());
    }
    Ok(if existed {
        format!("Профиль восстановлен. Состояние до восстановления сохранено в копии {stamp}.")
    } else {
        "Профиль восстановлен.".into()
    })
}
fn root(app: &tauri::AppHandle) -> Result<PathBuf, String> {
    Ok(app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?
        .join("minecraft"))
}
#[tauri::command]
pub fn list_backups(
    app: tauri::AppHandle,
    profile: crate::profiles::Profile,
) -> Result<Vec<Backup>, String> {
    crate::profiles::validate(&profile)?;
    let path = root(&app)?.join("backups").join(profile.id);
    if !path.exists() {
        return Ok(vec![]);
    }
    let mut backups = vec![];
    for entry in std::fs::read_dir(path).map_err(|e| e.to_string())? {
        let entry = entry.map_err(|e| e.to_string())?;
        let id = entry.file_name().to_string_lossy().into_owned();
        if valid_id(&id) && entry.file_type().map_err(|e| e.to_string())?.is_dir() {
            let created = id.parse::<u128>().unwrap_or(0) / 1_000_000_000;
            backups.push(Backup {
                id,
                created: created as u64,
            });
        }
    }
    backups.sort_by(|a, b| b.id.cmp(&a.id));
    Ok(backups)
}
#[tauri::command]
pub async fn create_backup(
    app: tauri::AppHandle,
    profile: crate::profiles::Profile,
) -> Result<String, String> {
    crate::profiles::validate(&profile)?;
    let root = root(&app)?;
    let guard = crate::operations::Guard::start("Создание резервной копии")?;
    let result = tauri::async_runtime::spawn_blocking(move || {
        create_at(&root, &profile.id)
            .map(|id| format!("Резервная копия {id} создана."))
            .map_err(|e| e.to_string())
    })
    .await
    .map_err(|e| e.to_string())
    .and_then(|r| r);
    guard.finish(result.as_ref().err().cloned());
    result
}
#[tauri::command]
pub async fn restore_backup(
    app: tauri::AppHandle,
    profile: crate::profiles::Profile,
    id: String,
) -> Result<String, String> {
    crate::profiles::validate(&profile)?;
    let root = root(&app)?;
    let guard = crate::operations::Guard::start("Восстановление резервной копии")?;
    let result = tauri::async_runtime::spawn_blocking(move || {
        restore_at(&root, &profile.id, &id).map_err(|e| e.to_string())
    })
    .await
    .map_err(|e| e.to_string())
    .and_then(|r| r);
    guard.finish(result.as_ref().err().cloned());
    result
}
#[cfg(test)]
mod tests {
    #[test]
    fn restores_world_and_preserves_previous_state() {
        let root = std::env::temp_dir().join(format!("astra-backup-{}", super::nonce().unwrap()));
        let world = root.join("instances/test/saves/world");
        std::fs::create_dir_all(&world).unwrap();
        std::fs::write(world.join("level.dat"), b"world-before").unwrap();
        let id = super::create_at(&root, "test").unwrap();
        std::fs::write(world.join("level.dat"), b"world-after").unwrap();
        super::restore_at(&root, "test", &id).unwrap();
        assert_eq!(
            std::fs::read(world.join("level.dat")).unwrap(),
            b"world-before"
        );
        let preserved = std::fs::read_dir(root.join("backups/test"))
            .unwrap()
            .flatten()
            .filter(|e| e.file_name() != id.as_str())
            .map(|e| std::fs::read(e.path().join("saves/world/level.dat")).unwrap())
            .collect::<Vec<_>>();
        assert_eq!(preserved, vec![b"world-after".to_vec()]);
        assert!(super::restore_at(&root, "test", "../escape").is_err());
    }
    #[cfg(unix)]
    #[test]
    fn rejects_symlinks_before_copying() {
        let root =
            std::env::temp_dir().join(format!("astra-backup-link-{}", super::nonce().unwrap()));
        std::fs::create_dir(&root).unwrap();
        std::os::unix::fs::symlink(std::env::temp_dir(), root.join("outside")).unwrap();
        assert!(super::copy_tree(&root, &root.with_extension("copy")).is_err());
        assert!(!root.with_extension("copy").exists());
    }
}
