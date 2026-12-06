use anyhow::{bail, Context, Result};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use sha2::{Digest, Sha512};
use std::{io::Read, path::Path};
use tauri::Manager;

#[derive(Clone, Serialize, Deserialize)]
pub struct Update {
    pub filename: String,
    pub hash: String,
    pub project: String,
    pub current: String,
    pub version: String,
    pub next_filename: String,
    pub next_hash: String,
}
fn safe_name(value: &str) -> bool {
    !value.is_empty() && !value.contains(['/', '\\']) && value != "." && value != ".."
}
fn file_hash(path: &Path) -> Result<String> {
    let metadata = std::fs::symlink_metadata(path)?;
    if !metadata.file_type().is_file() || metadata.len() > 128 * 1024 * 1024 {
        bail!("Неподдерживаемый файл мода");
    }
    let mut file = std::fs::File::open(path)?;
    let mut hasher = Sha512::new();
    let mut buffer = [0; 65536];
    loop {
        let n = file.read(&mut buffer)?;
        if n == 0 {
            break;
        }
        hasher.update(&buffer[..n]);
    }
    Ok(hasher
        .finalize()
        .iter()
        .map(|b| format!("{b:02x}"))
        .collect())
}

#[tauri::command]
pub async fn check_mod_updates(
    app: tauri::AppHandle,
    profile: crate::profiles::Profile,
) -> Result<Vec<Update>, String> {
    crate::profiles::validate(&profile)?;
    let root = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?
        .join("minecraft/instances")
        .join(&profile.id)
        .join("mods");
    tauri::async_runtime::spawn_blocking(move||->Result<Vec<Update>>{
        if !root.exists(){return Ok(vec![]);}let mut files=vec![];
        for entry in std::fs::read_dir(&root)?{let entry=entry?;let name=entry.file_name().to_string_lossy().into_owned();if name.ends_with(".jar")&&entry.file_type()?.is_file(){files.push((name,file_hash(&entry.path())?));if files.len()>1000{bail!("Слишком много модов для одной проверки");}}}
        let http=crate::runtime::client()?;let mut updates=vec![];
        for chunk in files.chunks(100){let hashes=chunk.iter().map(|(_,h)|h).collect::<Vec<_>>();
            let current:Value=http.post("https://api.modrinth.com/v2/version_files").json(&json!({"hashes":hashes,"algorithm":"sha512"})).send()?.error_for_status()?.json()?;
            let latest:Value=http.post("https://api.modrinth.com/v2/version_files/update").json(&json!({"hashes":hashes,"algorithm":"sha512","loaders":[profile.loader],"game_versions":[profile.version],"version_types":["release"]})).send()?.error_for_status()?.json()?;
            for (name,hash)in chunk{let old=&current[hash];let new=&latest[hash];if old["id"].is_null()||new["id"].is_null()||old["id"]==new["id"]{continue;}let files=new["files"].as_array().context("Нет файлов обновления")?;let file=files.iter().find(|f|f["primary"]==true).or_else(||files.first()).context("Нет файла обновления")?;
                let string=|v:&Value|v.as_str().map(str::to_owned).context("Некорректный ответ Modrinth");
                updates.push(Update{filename:name.clone(),hash:hash.clone(),project:string(&new["project_id"])?,current:string(&old["version_number"])?,version:string(&new["id"])?,next_filename:string(&file["filename"])?,next_hash:string(&file["hashes"]["sha512"])?});
            }
        }Ok(updates)
    }).await.map_err(|e|e.to_string())?.map_err(|e|e.to_string())
}

#[tauri::command]
pub async fn apply_mod_update(
    app: tauri::AppHandle,
    profile: crate::profiles::Profile,
    update: Update,
) -> Result<String, String> {
    if crate::operations::operation_status()?.active {
        return Err(
            "Дождитесь завершения загрузки или закройте Minecraft перед обновлением".into(),
        );
    }
    crate::profiles::validate(&profile)?;
    if !safe_name(&update.filename)
        || !safe_name(&update.next_filename)
        || update.hash.len() != 128
        || update.next_hash.len() != 128
        || !update.hash.chars().all(|c| c.is_ascii_hexdigit())
        || !update.next_hash.chars().all(|c| c.is_ascii_hexdigit())
    {
        return Err("Некорректные данные обновления".into());
    }
    let root = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?
        .join("minecraft/instances")
        .join(&profile.id)
        .join("mods");
    if file_hash(&root.join(&update.filename)).map_err(|e| e.to_string())? != update.hash {
        return Err("Мод изменился после проверки. Повторите проверку обновлений".into());
    }
    let guard = crate::operations::Guard::start("Обновление мода")?;
    let archive = root.join(".astra-history");
    std::fs::create_dir_all(&archive).map_err(|e| e.to_string())?;
    let id = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map_err(|e| e.to_string())?
        .as_nanos()
        .to_string();
    let old_copy = archive.join(format!("{id}-{}", update.filename));
    std::fs::copy(root.join(&update.filename), &old_copy).map_err(|e| e.to_string())?;
    let result = crate::catalog::install_catalog_inner(
        app,
        profile.clone(),
        update.project.clone(),
        profile.version.clone(),
        profile.loader.clone(),
        "mod".into(),
        Some(update.version.clone()),
    )
    .await?;
    if file_hash(&root.join(&update.next_filename)).map_err(|e| e.to_string())? != update.next_hash
    {
        return Err("Файл обновления не соответствует проверенному плану".into());
    }
    if update.filename != update.next_filename {
        std::fs::rename(
            root.join(&update.filename),
            archive.join(format!("retired-{id}-{}", update.filename)),
        )
        .map_err(|e| e.to_string())?;
    }
    let record = History {
        id: id.clone(),
        update,
        restored: false,
    };
    std::fs::write(
        archive.join(format!("{id}.json")),
        serde_json::to_vec_pretty(&record).map_err(|e| e.to_string())?,
    )
    .map_err(|e| e.to_string())?;
    guard.finish(None);
    Ok(result)
}

#[derive(Serialize, Deserialize)]
pub struct History {
    pub id: String,
    pub update: Update,
    pub restored: bool,
}
#[tauri::command]
pub fn mod_history(
    app: tauri::AppHandle,
    profile: crate::profiles::Profile,
) -> Result<Vec<History>, String> {
    crate::profiles::validate(&profile)?;
    let root = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?
        .join("minecraft/instances")
        .join(profile.id)
        .join("mods/.astra-history");
    if !root.exists() {
        return Ok(vec![]);
    }
    let mut records = vec![];
    for entry in std::fs::read_dir(root).map_err(|e| e.to_string())? {
        let entry = entry.map_err(|e| e.to_string())?;
        if entry.path().extension().is_some_and(|s| s == "json")
            && entry.file_type().map_err(|e| e.to_string())?.is_file()
        {
            let record: History =
                serde_json::from_slice(&std::fs::read(entry.path()).map_err(|e| e.to_string())?)
                    .map_err(|e| e.to_string())?;
            records.push(record);
        }
    }
    records.sort_by(|a, b| b.id.cmp(&a.id));
    Ok(records)
}
#[tauri::command]
pub fn restore_mod_update(
    app: tauri::AppHandle,
    profile: crate::profiles::Profile,
    id: String,
) -> Result<(), String> {
    if crate::operations::operation_status()?.active {
        return Err("Закройте Minecraft и дождитесь завершения загрузок перед откатом".into());
    }
    crate::profiles::validate(&profile)?;
    if id.is_empty() || id.len() > 40 || !id.chars().all(|c| c.is_ascii_digit()) {
        return Err("Некорректный ID копии".into());
    }
    let root = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?
        .join("minecraft/instances")
        .join(profile.id)
        .join("mods");
    restore_at(&root, &id)
}
fn restore_at(root: &Path, id: &str) -> Result<(), String> {
    let archive = root.join(".astra-history");
    let record_path = archive.join(format!("{id}.json"));
    let mut record: History =
        serde_json::from_slice(&std::fs::read(&record_path).map_err(|e| e.to_string())?)
            .map_err(|e| e.to_string())?;
    if record.restored
        || record.id != id
        || !safe_name(&record.update.filename)
        || !safe_name(&record.update.next_filename)
    {
        return Err("Копия уже восстановлена или повреждена".into());
    }
    let current = root.join(&record.update.next_filename);
    let old = archive.join(format!("{id}-{}", record.update.filename));
    if file_hash(&current).map_err(|e| e.to_string())? != record.update.next_hash
        || file_hash(&old).map_err(|e| e.to_string())? != record.update.hash
    {
        return Err("Файлы изменились; автоматический откат отменён".into());
    }
    let destination = root.join(&record.update.filename);
    if destination != current && destination.exists() {
        return Err("Файл старой версии уже существует".into());
    }
    let saved = archive.join(format!("restored-{id}-{}", record.update.next_filename));
    if saved.exists() {
        return Err("Копия текущей версии уже существует".into());
    }
    let staging = root.join(format!(".astra-restore-{id}.pending"));
    let mut output = std::fs::OpenOptions::new()
        .write(true)
        .create_new(true)
        .open(&staging)
        .map_err(|e| e.to_string())?;
    std::io::copy(
        &mut std::fs::File::open(&old).map_err(|e| e.to_string())?,
        &mut output,
    )
    .map_err(|e| e.to_string())?;
    output.sync_all().map_err(|e| e.to_string())?;
    drop(output);
    std::fs::rename(&current, &saved).map_err(|e| e.to_string())?;
    if let Err(e) = std::fs::rename(&staging, &destination) {
        let _ = std::fs::rename(&saved, &current);
        return Err(e.to_string());
    }
    record.restored = true;
    std::fs::write(
        record_path,
        serde_json::to_vec_pretty(&record).map_err(|e| e.to_string())?,
    )
    .map_err(|e| e.to_string())?;
    Ok(())
}
#[cfg(test)]
mod tests {
    #[test]
    fn restores_previous_file_and_keeps_new_file_in_history() {
        use super::*;
        let root = std::env::temp_dir().join(format!(
            "astra-rollback-test-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let archive = root.join(".astra-history");
        std::fs::create_dir_all(&archive).unwrap();
        std::fs::write(root.join("new.jar"), b"new content").unwrap();
        std::fs::write(archive.join("123-old.jar"), b"old content").unwrap();
        let record = History {
            id: "123".into(),
            restored: false,
            update: Update {
                filename: "old.jar".into(),
                next_filename: "new.jar".into(),
                hash: file_hash(&archive.join("123-old.jar")).unwrap(),
                next_hash: file_hash(&root.join("new.jar")).unwrap(),
                project: "test".into(),
                current: "1".into(),
                version: "2".into(),
            },
        };
        std::fs::write(
            archive.join("123.json"),
            serde_json::to_vec(&record).unwrap(),
        )
        .unwrap();
        restore_at(&root, "123").unwrap();
        assert_eq!(std::fs::read(root.join("old.jar")).unwrap(), b"old content");
        assert_eq!(
            std::fs::read(archive.join("restored-123-new.jar")).unwrap(),
            b"new content"
        );
        assert!(!root.join("new.jar").exists());
        assert!(restore_at(&root, "123").is_err());
    }
    #[test]
    fn rejects_paths() {
        assert!(!super::safe_name("../a.jar"));
        assert!(!super::safe_name("a\\b.jar"));
        assert!(super::safe_name("sodium.jar"));
    }
}
