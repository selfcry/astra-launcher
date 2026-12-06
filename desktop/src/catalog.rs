use serde_json::{json, Value};
use sha2::{Digest, Sha512};
use std::io::Read;

#[tauri::command]
pub fn installed_files(
    app: tauri::AppHandle,
    profile: crate::profiles::Profile,
    kind: String,
) -> Result<Vec<String>, String> {
    crate::profiles::validate(&profile)?;
    let folder = match kind.as_str() {
        "mod" => "mods",
        "resourcepack" => "resourcepacks",
        "shader" => "shaderpacks",
        _ => return Err("Неизвестный тип".into()),
    };
    let path = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?
        .join("minecraft/instances")
        .join(profile.id)
        .join(folder);
    if !path.exists() {
        return Ok(vec![]);
    }
    let mut names = vec![];
    for entry in std::fs::read_dir(path).map_err(|e| e.to_string())? {
        let entry = entry.map_err(|e| e.to_string())?;
        if entry.file_type().map_err(|e| e.to_string())?.is_file() {
            names.push(entry.file_name().to_string_lossy().into_owned());
        }
    }
    names.sort();
    Ok(names)
}

#[tauri::command]
pub fn toggle_mod(
    app: tauri::AppHandle,
    profile: crate::profiles::Profile,
    filename: String,
) -> Result<(), String> {
    if crate::operations::operation_status()?.active {
        return Err(
            "Закройте Minecraft и дождитесь завершения загрузок перед изменением модов".into(),
        );
    }
    crate::profiles::validate(&profile)?;
    if filename.contains(['/', '\\'])
        || !(filename.ends_with(".jar") || filename.ends_with(".jar.disabled"))
    {
        return Err("Некорректное имя мода".into());
    }
    let root = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?
        .join("minecraft/instances")
        .join(profile.id)
        .join("mods");
    let target = if let Some(name) = filename.strip_suffix(".disabled") {
        root.join(name)
    } else {
        root.join(format!("{filename}.disabled"))
    };
    if target.exists() {
        return Err("Целевой файл уже существует".into());
    }
    let source = root.join(&filename);
    if std::fs::symlink_metadata(&source)
        .map_err(|e| e.to_string())?
        .file_type()
        .is_symlink()
    {
        return Err("Символическая ссылка не поддерживается".into());
    }
    std::fs::rename(source, target).map_err(|e| e.to_string())
}
use tauri::Manager;

fn validate_plan(versions: &[Value]) -> anyhow::Result<()> {
    let mut projects = std::collections::HashMap::new();
    for version in versions {
        let project = version["project_id"]
            .as_str()
            .ok_or_else(|| anyhow::anyhow!("Нет ID проекта зависимости"))?;
        let id = version["id"]
            .as_str()
            .ok_or_else(|| anyhow::anyhow!("Нет ID версии зависимости"))?;
        if projects
            .insert(project, id)
            .is_some_and(|previous| previous != id)
        {
            anyhow::bail!("Зависимости требуют разные версии одного проекта: {project}");
        }
    }
    for version in versions {
        if let Some(dependencies) = version["dependencies"].as_array() {
            for dependency in dependencies {
                if dependency["dependency_type"] == "incompatible" {
                    let conflict = dependency["project_id"]
                        .as_str()
                        .is_some_and(|id| projects.contains_key(id))
                        || dependency["version_id"]
                            .as_str()
                            .is_some_and(|id| projects.values().any(|v| *v == id));
                    if conflict {
                        anyhow::bail!("В плане установки найдены несовместимые моды");
                    }
                }
            }
        }
    }
    Ok(())
}

#[tauri::command]
pub async fn search_catalog(
    query: String,
    kind: String,
    game_version: Option<String>,
    loader: Option<String>,
) -> Result<Value, String> {
    if query.len() > 200 || !["mod", "resourcepack", "shader", "modpack"].contains(&kind.as_str()) {
        return Err("Некорректный поиск".into());
    }
    tauri::async_runtime::spawn_blocking(move || -> anyhow::Result<Value> {
        let mut facets = vec![vec![format!("project_type:{kind}")]];
        if let Some(version) = game_version.filter(|v| !v.is_empty()) {
            facets.push(vec![format!("versions:{version}")]);
        }
        if kind == "mod" {
            if let Some(loader) = loader.filter(|v| v != "vanilla") {
                facets.push(vec![format!("categories:{loader}")]);
            }
        }
        Ok(crate::runtime::client()?
            .get("https://api.modrinth.com/v2/search")
            .query(&[
                ("query", query),
                ("facets", json!(facets).to_string()),
                ("limit", "30".into()),
            ])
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
    fn rejects_conflicting_dependency_versions() {
        use serde_json::json;
        assert!(super::validate_plan(&[
            json!({"id":"a","project_id":"same"}),
            json!({"id":"b","project_id":"same"})
        ])
        .is_err());
        assert!(super::validate_plan(&[json!({"id":"a","project_id":"first","dependencies":[{"dependency_type":"incompatible","project_id":"second"}]}),json!({"id":"b","project_id":"second"})]).is_err());
    }
    #[test]
    #[ignore = "Calls real Modrinth API"]
    fn modrinth_live_search() {
        let value: serde_json::Value = crate::runtime::client()
            .unwrap()
            .get("https://api.modrinth.com/v2/search")
            .query(&[("query", "sodium"), ("limit", "1")])
            .send()
            .unwrap()
            .error_for_status()
            .unwrap()
            .json()
            .unwrap();
        assert!(value["hits"]
            .as_array()
            .is_some_and(|hits| !hits.is_empty()));
        assert!(value["hits"][0]["project_id"].is_string());
    }
}

#[tauri::command]
#[allow(clippy::too_many_arguments)]
pub async fn install_catalog(
    app: tauri::AppHandle,
    profile: crate::profiles::Profile,
    project: String,
    game_version: String,
    loader: String,
    kind: String,
    version_id: Option<String>,
) -> Result<String, String> {
    let guard = crate::operations::Guard::start("Загрузка файлов Modrinth")?;
    let result = install_catalog_inner(
        app,
        profile,
        project,
        game_version,
        loader,
        kind,
        version_id,
    )
    .await;
    guard.finish(result.as_ref().err().cloned());
    result
}
pub(crate) async fn install_catalog_inner(
    app: tauri::AppHandle,
    profile: crate::profiles::Profile,
    project: String,
    game_version: String,
    loader: String,
    kind: String,
    version_id: Option<String>,
) -> Result<String, String> {
    crate::profiles::validate(&profile)?;
    if !project
        .chars()
        .all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_')
        || project.is_empty()
        || project.len() > 100
    {
        return Err("Некорректный проект".into());
    }
    let folder = match kind.as_str() {
        "mod" => "mods",
        "resourcepack" => "resourcepacks",
        "shader" => "shaderpacks",
        _ => return Err("Тип не поддерживается".into()),
    };
    let root = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?
        .join("minecraft/instances")
        .join(profile.id)
        .join(folder);
    tauri::async_runtime::spawn_blocking(move || -> anyhow::Result<String> {
        let http = crate::runtime::client()?;
        let versions: Value = if let Some(id) = version_id {
            if id.is_empty() || !id.chars().all(|c| c.is_ascii_alphanumeric()) {
                anyhow::bail!("Некорректная версия мода");
            }
            let value: Value = http
                .get(format!("https://api.modrinth.com/v2/version/{id}"))
                .send()?
                .error_for_status()?
                .json()?;
            if value["project_id"] != project
                || !value["game_versions"]
                    .as_array()
                    .is_some_and(|a| a.contains(&json!(game_version)))
                || !value["loaders"]
                    .as_array()
                    .is_some_and(|a| a.contains(&json!(loader)))
            {
                anyhow::bail!("Версия несовместима с выбранным профилем");
            }
            json!([value])
        } else {
            http.get(format!(
                "https://api.modrinth.com/v2/project/{project}/version"
            ))
            .query(&[
                ("game_versions", json!([game_version]).to_string()),
                ("loaders", json!([loader]).to_string()),
            ])
            .send()?
            .error_for_status()?
            .json()?
        };
        let version = versions
            .as_array()
            .and_then(|a| a.first())
            .ok_or_else(|| anyhow::anyhow!("Нет совместимой версии"))?;
        let mut pending = vec![version.clone()];
        let mut planned = Vec::new();
        let mut seen = std::collections::HashSet::new();
        while let Some(item) = pending.pop() {
            let id = item["id"]
                .as_str()
                .ok_or_else(|| anyhow::anyhow!("Нет ID версии"))?
                .to_string();
            if !seen.insert(id) {
                continue;
            }
            if seen.len() > 64 {
                anyhow::bail!("Слишком много зависимостей");
            }
            if let Some(deps) = item["dependencies"].as_array() {
                for dep in deps {
                    if dep["dependency_type"] != "required" {
                        continue;
                    }
                    let resolved: Value = if let Some(id) = dep["version_id"].as_str() {
                        if !id.chars().all(|c| c.is_ascii_alphanumeric()) {
                            anyhow::bail!("Некорректный ID зависимости");
                        }
                        http.get(format!("https://api.modrinth.com/v2/version/{id}"))
                            .send()?
                            .error_for_status()?
                            .json()?
                    } else if let Some(id) = dep["project_id"].as_str() {
                        if !id.chars().all(|c| c.is_ascii_alphanumeric()) {
                            anyhow::bail!("Некорректный ID проекта");
                        }
                        let options: Value = http
                            .get(format!("https://api.modrinth.com/v2/project/{id}/version"))
                            .query(&[
                                ("game_versions", json!([game_version]).to_string()),
                                ("loaders", json!([loader]).to_string()),
                            ])
                            .send()?
                            .error_for_status()?
                            .json()?;
                        options
                            .as_array()
                            .and_then(|a| a.first())
                            .ok_or_else(|| anyhow::anyhow!("Нет совместимой зависимости"))?
                            .clone()
                    } else {
                        anyhow::bail!("Зависимость требует ручной установки");
                    };
                    if !resolved["game_versions"]
                        .as_array()
                        .is_some_and(|a| a.contains(&json!(game_version)))
                        || !resolved["loaders"]
                            .as_array()
                            .is_some_and(|a| a.contains(&json!(loader)))
                    {
                        anyhow::bail!("Зависимость несовместима с профилем");
                    }
                    pending.push(resolved);
                }
            }
            planned.push(item);
        }
        validate_plan(&planned)?;
        let mut staged = Vec::new();
        let mut staged_size = 0usize;
        let mut filenames = std::collections::HashSet::new();
        for version in &planned {
            let files = version["files"]
                .as_array()
                .ok_or_else(|| anyhow::anyhow!("Нет файлов"))?;
            let file = files
                .iter()
                .find(|f| f["primary"] == true)
                .or_else(|| files.first())
                .ok_or_else(|| anyhow::anyhow!("Нет файла"))?;
            let name = file["filename"]
                .as_str()
                .ok_or_else(|| anyhow::anyhow!("Нет имени"))?;
            if name.contains(['/', '\\']) || name == "." || name == ".." {
                anyhow::bail!("Некорректное имя файла");
            }
            let url = file["url"]
                .as_str()
                .filter(|u| u.starts_with("https://cdn.modrinth.com/"))
                .ok_or_else(|| anyhow::anyhow!("Неподдерживаемый источник"))?;
            let mut bytes = Vec::new();
            http.get(url)
                .send()?
                .error_for_status()?
                .take(128 * 1024 * 1024 + 1)
                .read_to_end(&mut bytes)?;
            if bytes.len() > 128 * 1024 * 1024 {
                anyhow::bail!("Файл слишком большой");
            }
            let actual: String = Sha512::digest(&bytes)
                .iter()
                .map(|b| format!("{b:02x}"))
                .collect();
            if Some(actual.as_str()) != file["hashes"]["sha512"].as_str() {
                anyhow::bail!("SHA-512 не совпал");
            }
            if !filenames.insert(name.to_string()) {
                anyhow::bail!("Разные зависимости используют одно имя файла");
            }
            staged_size += bytes.len();
            if staged_size > 256 * 1024 * 1024 {
                anyhow::bail!("Пакет модов превышает лимит 256 МБ для одной операции");
            }
            staged.push((name.to_string(), bytes));
        }
        let installed = crate::file_store::commit_files(&root, staged)?;
        Ok(format!("Установлено: {}", installed.join(", ")))
    })
    .await
    .map_err(|e| e.to_string())?
    .map_err(|e| e.to_string())
}
