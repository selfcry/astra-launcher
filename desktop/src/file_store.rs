use anyhow::{bail, Context, Result};
use std::{
    io::Write,
    path::{Path, PathBuf},
};

pub fn commit_files(root: &Path, files: Vec<(String, Vec<u8>)>) -> Result<Vec<String>> {
    std::fs::create_dir_all(root)?;
    for (name, _) in &files {
        if name.is_empty() || name.contains(['/', '\\']) || name == "." || name == ".." {
            bail!("Недопустимое имя устанавливаемого файла");
        }
        match std::fs::symlink_metadata(root.join(name)) {
            Ok(m) if !m.file_type().is_file() => bail!("Целевой путь не является обычным файлом"),
            Err(e) if e.kind() != std::io::ErrorKind::NotFound => return Err(e.into()),
            _ => {}
        }
    }
    let nonce = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)?
        .as_nanos();
    let transaction = root.join(format!(".astra-files-{nonce}"));
    std::fs::create_dir(&transaction)?;
    for (index, (_, bytes)) in files.iter().enumerate() {
        let mut file = std::fs::OpenOptions::new()
            .create_new(true)
            .write(true)
            .open(transaction.join(format!("{index}.pending")))?;
        file.write_all(bytes)?;
        file.sync_all()?;
    }
    let mut committed: Vec<(PathBuf, Option<PathBuf>)> = vec![];
    for (index, (name, _)) in files.iter().enumerate() {
        let destination = root.join(name);
        let backup = if destination.exists() {
            let backup = transaction.join(format!("{index}-{name}.backup"));
            if let Err(error) = std::fs::rename(&destination, &backup) {
                rollback(&transaction, &committed)?;
                return Err(error.into());
            }
            Some(backup)
        } else {
            None
        };
        if let Err(error) =
            std::fs::rename(transaction.join(format!("{index}.pending")), &destination)
        {
            if let Some(old) = &backup {
                std::fs::rename(old, &destination).context("Не удалось вернуть предыдущий файл")?;
            }
            rollback(&transaction, &committed)?;
            return Err(error.into());
        }
        committed.push((destination, backup));
    }
    Ok(files.into_iter().map(|(name, _)| name).collect())
}
fn rollback(transaction: &Path, committed: &[(PathBuf, Option<PathBuf>)]) -> Result<()> {
    for (index, (destination, backup)) in committed.iter().enumerate().rev() {
        std::fs::rename(
            destination,
            transaction.join(format!("{index}.uncommitted")),
        )
        .context("Не удалось отложить незавершённое обновление")?;
        if let Some(backup) = backup {
            std::fs::rename(backup, destination)
                .context("Не удалось восстановить файл из резервной копии")?;
        }
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    #[test]
    fn validates_before_replacing_existing_files() {
        let root = std::env::temp_dir().join(format!(
            "astra-file-store-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        std::fs::create_dir(&root).unwrap();
        std::fs::write(root.join("mod.jar"), b"old").unwrap();
        assert!(super::commit_files(
            &root,
            vec![
                ("mod.jar".into(), b"new".to_vec()),
                ("../escape".into(), vec![])
            ]
        )
        .is_err());
        assert_eq!(std::fs::read(root.join("mod.jar")).unwrap(), b"old");
        super::commit_files(&root, vec![("mod.jar".into(), b"new".to_vec())]).unwrap();
        assert_eq!(std::fs::read(root.join("mod.jar")).unwrap(), b"new");
        let backup = std::fs::read_dir(&root)
            .unwrap()
            .flatten()
            .find(|e| e.file_type().unwrap().is_dir())
            .unwrap()
            .path()
            .join("0-mod.jar.backup");
        assert_eq!(std::fs::read(backup).unwrap(), b"old");
    }
}
