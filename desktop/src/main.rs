use mc_launcher_core::prelude::*;
use tauri::Manager;
mod catalog;
mod operations;
mod profiles;
mod runtime;

#[tauri::command]
async fn play_game(
    app: tauri::AppHandle,
    profile: profiles::Profile,
) -> std::result::Result<String, String> {
    profiles::validate(&profile)?;
    let version = profile.version.clone();
    if version.is_empty()
        || version.len() > 64
        || !version
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || matches!(c, '.' | '-' | '_'))
    {
        return Err("Некорректная версия".into());
    }
    let path = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?
        .join("minecraft");
    operations::start("Подготовка Java")?;
    let result =
        tauri::async_runtime::spawn_blocking(move || -> std::result::Result<String, String> {
            let launcher = Launcher::new(&path);
            let metadata = launcher.load_version(&version).map_err(|e| e.to_string())?;
            let java = if profile.java.trim().is_empty() {
                let major = runtime::java_major(&path, &version).map_err(|e| e.to_string())?;
                runtime::ensure_java(&path.join("runtime"), major).map_err(|e| e.to_string())?
            } else {
                profile.java.clone().into()
            };
            let launch = launcher
                .build_launch_command_from_version(
                    &metadata,
                    LaunchOptions {
                        account: Account::offline(&profile.nickname),
                        java_executable: Some(java),
                        game_directory: Some(path.join("instances").join(&profile.id)),
                        launcher_name: "Astra Launcher".into(),
                        ..Default::default()
                    },
                )
                .map_err(|e| e.to_string())?;
            let mut launch = launch;
            astra_launcher::apply_macos_compatibility(&path, &mut launch.args)
                .map_err(|e| e.to_string())?;
            std::fs::create_dir_all(&launch.working_dir).map_err(|e| e.to_string())?;
            launch
                .args
                .retain(|a| !a.starts_with("-Xmx") && !a.starts_with("-Xms"));
            launch.args.insert(0, format!("-Xmx{}M", profile.ram));
            astra_launcher::validate_launch_arguments(&launch.args).map_err(|e| e.to_string())?;
            let log_dir = path.join("astra-logs");
            std::fs::create_dir_all(&log_dir).map_err(|e| e.to_string())?;
            let log =
                std::fs::File::create(log_dir.join("latest.log")).map_err(|e| e.to_string())?;
            let stderr = log.try_clone().map_err(|e| e.to_string())?;
            operations::stage("Minecraft запущен");
            let status = std::process::Command::new(launch.executable)
                .args(launch.args)
                .envs(launch.env)
                .current_dir(launch.working_dir)
                .stdout(log)
                .stderr(stderr)
                .status()
                .map_err(|e| format!("Не удалось запустить Java: {e}"))?;
            if !status.success() {
                return Err(format!(
                    "Minecraft завершился с ошибкой {status}. Лог: {}",
                    log_dir.join("latest.log").display()
                ));
            }
            Ok("Minecraft закрыт. Можно играть снова.".into())
        })
        .await
        .map_err(|e| e.to_string())?;
    operations::end(result.as_ref().err().cloned());
    result
}

#[tauri::command]
async fn install_game(
    app: tauri::AppHandle,
    version: String,
    loader: Option<String>,
) -> std::result::Result<String, String> {
    if version.len() > 64
        || !version
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || matches!(c, '.' | '-' | '_'))
    {
        return Err("Некорректная версия".into());
    }
    let path = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?
        .join("minecraft");
    operations::start("Подготовка установки")?;
    let result = tauri::async_runtime::spawn_blocking(move || {
        let mut request = InstallRequest::vanilla(version);
        request.loader = match loader.as_deref() {
            None | Some("vanilla") => None,
            Some("fabric") => Some(LoaderSpec::Fabric {
                version: LoaderVersion::LatestStable,
            }),
            Some("quilt") => Some(LoaderSpec::Quilt {
                version: LoaderVersion::Latest,
            }),
            _ => return Err("Неизвестный загрузчик".to_string()),
        };
        Launcher::new(path)
            .install_with_progress(request, &mut operations::report)
            .map(|r| r.version_id)
            .map_err(|e| e.to_string())
    })
    .await
    .map_err(|e| e.to_string())?;
    operations::end(result.as_ref().err().cloned());
    result
}

#[tauri::command]
fn read_log(app: tauri::AppHandle) -> std::result::Result<String, String> {
    use std::io::{Read, Seek, SeekFrom};
    let path = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?
        .join("minecraft/astra-logs/latest.log");
    let mut file = std::fs::File::open(path).map_err(|e| e.to_string())?;
    let length = file.metadata().map_err(|e| e.to_string())?.len();
    file.seek(SeekFrom::Start(length.saturating_sub(262144)))
        .map_err(|e| e.to_string())?;
    let mut bytes = Vec::new();
    file.read_to_end(&mut bytes).map_err(|e| e.to_string())?;
    Ok(String::from_utf8_lossy(&bytes).into_owned())
}

#[tauri::command]
fn window_action(app: tauri::AppHandle, action: String) -> std::result::Result<(), String> {
    let window = app.get_webview_window("main").ok_or("Окно не найдено")?;
    match action.as_str() {
        "min" => window.minimize(),
        "max" => {
            if window.is_maximized().map_err(|e| e.to_string())? {
                window.unmaximize()
            } else {
                window.maximize()
            }
        }
        "close" => window.close(),
        _ => return Err("Неизвестное действие".into()),
    }
    .map_err(|e| e.to_string())
}
fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            install_game,
            play_game,
            read_log,
            window_action,
            operations::operation_status,
            operations::app_info,
            runtime::available_versions,
            catalog::search_catalog,
            catalog::install_catalog,
            catalog::installed_files,
            catalog::toggle_mod,
            profiles::list_profiles,
            profiles::save_profiles
        ])
        .run(tauri::generate_context!())
        .expect("Cannot start Astra Launcher");
}
