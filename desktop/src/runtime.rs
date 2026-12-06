use anyhow::{bail, Context, Result};
use serde_json::Value;
use sha2::{Digest, Sha256};
use std::{
    io::{Read, Write},
    path::{Path, PathBuf},
    process::Command,
    time::Duration,
};

pub fn client() -> Result<reqwest::blocking::Client> {
    Ok(reqwest::blocking::Client::builder()
        .user_agent("AstraLauncher/0.1.0")
        .connect_timeout(Duration::from_secs(20))
        .timeout(Duration::from_secs(600))
        .build()?)
}

pub fn java_major(root: &Path, version: &str) -> Result<u64> {
    let mut id = version.to_string();
    for _ in 0..8 {
        if id.contains(['/', '\\']) || id == ".." {
            bail!("Некорректная родительская версия");
        }
        let value: Value = serde_json::from_slice(&std::fs::read(
            root.join("versions").join(&id).join(format!("{id}.json")),
        )?)?;
        if let Some(major) = value["javaVersion"]["majorVersion"].as_u64() {
            return Ok(major);
        }
        if let Some(parent) = value["inheritsFrom"].as_str() {
            id = parent.into();
        } else {
            return Ok(8);
        }
    }
    bail!("Слишком глубокая цепочка версий")
}

#[derive(serde::Serialize)]
pub struct JavaCheck {
    pub version: String,
    pub arch: String,
    pub major: u64,
}
pub fn check_java(path: &Path, required: u64) -> Result<JavaCheck> {
    use std::process::Stdio;
    let mut child = Command::new(path)
        .args(["-XshowSettings:properties", "-version"])
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .context("Не удалось запустить выбранную Java")?;
    let deadline = std::time::Instant::now() + Duration::from_secs(15);
    loop {
        if child.try_wait()?.is_some() {
            break;
        }
        if std::time::Instant::now() >= deadline {
            child.kill()?;
            let _ = child.wait();
            bail!("Java не ответила за 15 секунд");
        }
        std::thread::sleep(Duration::from_millis(50));
    }
    let output = child.wait_with_output()?;
    if !output.status.success() {
        bail!("Проверка Java завершилась с ошибкой");
    }
    let text = String::from_utf8_lossy(&output.stderr);
    let property = |key: &str| {
        text.lines()
            .filter_map(|line| line.trim().split_once(" = "))
            .find(|(k, _)| *k == key)
            .map(|(_, v)| v.trim().to_string())
    };
    let version = property("java.version").context("Java не сообщила свою версию")?;
    let major = parse_major(&version).context("Не удалось разобрать версию Java")?;
    if major < required {
        bail!("Minecraft требует Java {required} или новее, выбрана Java {major}");
    }
    let arch = property("os.arch").context("Java не сообщила архитектуру")?;
    if cfg!(target_arch = "aarch64") && !matches!(arch.as_str(), "aarch64" | "arm64") {
        bail!("Выбрана Java {arch}, но игровые библиотеки рассчитаны на ARM64");
    }
    if cfg!(target_arch = "x86_64") && !matches!(arch.as_str(), "amd64" | "x86_64") {
        bail!("Выбрана Java {arch}, требуется x64");
    }
    Ok(JavaCheck {
        version,
        arch,
        major,
    })
}
fn parse_major(value: &str) -> Option<u64> {
    let text = value.strip_prefix("1.").unwrap_or(value);
    text.split(['.', '-', '_', '+']).next()?.parse().ok()
}

#[tauri::command]
pub async fn inspect_java(path: String, required: u64) -> Result<JavaCheck, String> {
    tauri::async_runtime::spawn_blocking(move || check_java(Path::new(&path), required))
        .await
        .map_err(|e| e.to_string())?
        .map_err(|e| e.to_string())
}

pub fn ensure_java(root: &Path, major: u64) -> Result<PathBuf> {
    if !(8..=99).contains(&major) {
        bail!("Некорректная версия Java");
    }
    let target = root.join(format!("java-{major}"));
    if let Some(java) = find_java(&target, 0) {
        return Ok(java);
    }
    let os = match std::env::consts::OS {
        "macos" => "mac",
        other => other,
    };
    let arch = match std::env::consts::ARCH {
        "x86_64" => "x64",
        "aarch64" => "aarch64",
        _ => bail!("Архитектура Java пока не поддерживается"),
    };
    let http = client()?;
    let assets: Value = http.get(format!("https://api.adoptium.net/v3/assets/latest/{major}/hotspot?architecture={arch}&image_type=jre&os={os}&vendor=eclipse")).send()?.error_for_status()?.json()?;
    let package = &assets[0]["binary"]["package"];
    let url = package["link"]
        .as_str()
        .context("Для этой платформы нет Temurin JRE")?;
    let checksum = package["checksum"]
        .as_str()
        .context("Отсутствует SHA-256 Java")?;
    if !url.starts_with("https://") {
        bail!("Небезопасный URL Java");
    }
    std::fs::create_dir_all(root)?;
    let archive = root.join(format!("java-{major}.download"));
    let mut response = http.get(url).send()?.error_for_status()?;
    let mut file = std::fs::File::create(&archive)?;
    let mut hash = Sha256::new();
    let mut buffer = [0u8; 65536];
    let mut total = 0u64;
    loop {
        let n = response.read(&mut buffer)?;
        if n == 0 {
            break;
        }
        total += n as u64;
        if total > 512 * 1024 * 1024 {
            bail!("Архив Java слишком большой");
        }
        hash.update(&buffer[..n]);
        file.write_all(&buffer[..n])?;
    }
    file.sync_all()?;
    drop(file);
    let actual: String = hash.finalize().iter().map(|b| format!("{b:02x}")).collect();
    if actual != checksum.to_lowercase() {
        bail!("SHA-256 Java не совпал; установка отменена");
    }
    let staging = root.join(format!("java-{major}-staging"));
    std::fs::create_dir_all(&staging)?;
    let status = Command::new("tar")
        .arg("-xf")
        .arg(&archive)
        .arg("-C")
        .arg(&staging)
        .status()
        .context("Не удалось запустить tar для Java")?;
    if !status.success() {
        bail!("Распаковка Java завершилась с ошибкой");
    }
    let java = find_java(&staging, 0).context("Архив не содержит java")?;
    let relative = java.strip_prefix(&staging)?.to_path_buf();
    std::fs::rename(&staging, &target)?;
    Ok(target.join(relative))
}

fn find_java(root: &Path, depth: u8) -> Option<PathBuf> {
    if depth > 5 {
        return None;
    }
    let executable = root
        .join("bin")
        .join(if cfg!(windows) { "java.exe" } else { "java" });
    if executable.is_file() {
        return Some(executable);
    }
    for entry in std::fs::read_dir(root).ok()?.flatten() {
        if entry.file_type().ok()?.is_dir() {
            if let Some(path) = find_java(&entry.path(), depth + 1) {
                return Some(path);
            }
        }
    }
    None
}

#[tauri::command]
pub async fn available_versions() -> Result<Value, String> {
    tauri::async_runtime::spawn_blocking(|| -> Result<Value> {
        Ok(client()?
            .get("https://piston-meta.mojang.com/mc/game/version_manifest_v2.json")
            .send()?
            .error_for_status()?
            .json()?)
    })
    .await
    .map_err(|e| e.to_string())?
    .map_err(|e| e.to_string())
}

#[cfg(test)]
mod tests {
    #[test]
    fn java_version_parser() {
        assert_eq!(super::parse_major("1.8.0_452"), Some(8));
        assert_eq!(super::parse_major("21.0.7+8"), Some(21));
        assert_eq!(super::parse_major("invalid"), None);
    }
    #[test]
    #[ignore = "Downloads a real Java runtime"]
    fn install_real_java() {
        let root = std::env::temp_dir().join("astra-runtime-verification");
        let java = super::ensure_java(&root, 17).expect("Java installation");
        let check = super::check_java(&java, 17).expect("Java preflight");
        assert_eq!(check.major, 17);
        assert!(super::check_java(&java, 21).is_err());
        assert!(std::process::Command::new(java)
            .arg("-version")
            .status()
            .unwrap()
            .success());
    }
}
