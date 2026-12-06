use serde::{Deserialize, Serialize};
use tauri::Manager;

#[derive(Clone, Serialize, Deserialize)]
pub struct Profile {
    pub id: String,
    pub name: String,
    pub version: String,
    pub nickname: String,
    pub java: String,
    pub ram: u32,
    #[serde(default = "vanilla")]
    pub loader: String,
}
fn vanilla() -> String {
    "vanilla".into()
}

pub fn validate(profile: &Profile) -> Result<(), String> {
    if !["vanilla", "fabric", "quilt", "forge", "neoforge"].contains(&profile.loader.as_str()) {
        return Err("Неизвестный загрузчик".into());
    }
    for (name, value) in [
        ("ID", &profile.id),
        ("Версия", &profile.version),
        ("Ник", &profile.nickname),
    ] {
        if value.is_empty()
            || value.len() > 64
            || !value
                .chars()
                .all(|c| c.is_ascii_alphanumeric() || matches!(c, '_' | '-' | '.'))
            || value == "."
            || value == ".."
        {
            return Err(format!("{name}: недопустимое значение"));
        }
    }
    if profile.nickname.len() > 16
        || !profile
            .nickname
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || c == '_')
        || profile.name.trim().is_empty()
        || profile.name.len() > 120
        || !(512..=65536).contains(&profile.ram)
    {
        return Err("Проверьте название, ник и RAM (512–65536 МБ)".into());
    }
    Ok(())
}

#[tauri::command]
pub fn list_profiles(app: tauri::AppHandle) -> Result<Vec<Profile>, String> {
    let path = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?
        .join("profiles.json");
    match std::fs::read(path) {
        Ok(bytes) => serde_json::from_slice(&bytes).map_err(|e| e.to_string()),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(Vec::new()),
        Err(e) => Err(e.to_string()),
    }
}

#[tauri::command]
pub fn save_profiles(app: tauri::AppHandle, profiles: Vec<Profile>) -> Result<(), String> {
    if profiles.len() > 1000 {
        return Err("Слишком много профилей".into());
    }
    let mut ids = std::collections::HashSet::new();
    for profile in &profiles {
        validate(profile)?;
        if !ids.insert(&profile.id) {
            return Err("Повторяющийся ID профиля".into());
        }
    }
    let root = app.path().app_data_dir().map_err(|e| e.to_string())?;
    std::fs::create_dir_all(&root).map_err(|e| e.to_string())?;
    let bytes = serde_json::to_vec_pretty(&profiles).map_err(|e| e.to_string())?;
    let destination = root.join("profiles.json");
    if destination.exists() {
        std::fs::copy(&destination, root.join("profiles.backup.json"))
            .map_err(|e| e.to_string())?;
    }
    std::fs::write(root.join("profiles.pending.json"), bytes).map_err(|e| e.to_string())?;
    std::fs::rename(root.join("profiles.pending.json"), destination).map_err(|e| e.to_string())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn rejects_traversal_and_invalid_memory() {
        let mut p = Profile {
            id: "../escape".into(),
            name: "Test".into(),
            version: "1.20.1".into(),
            nickname: "Steve".into(),
            java: String::new(),
            ram: 2048,
            loader: "vanilla".into(),
        };
        assert!(validate(&p).is_err());
        p.id = "valid".into();
        assert!(validate(&p).is_ok());
        p.ram = 0;
        assert!(validate(&p).is_err());
    }
}
