use anyhow::{bail, Context, Result};
use mc_launcher_core::prelude::*;
use std::{path::PathBuf, process::Command};

fn main() -> Result<()> {
    let args: Vec<String> = std::env::args().skip(1).collect();
    if args.len() < 3 {
        println!("Astra Launcher\nUsage: astra-launcher <install|play|play-installed> <version> <data-directory> [nickname] [java-path]");
        return Ok(());
    }
    let action = &args[0];
    if action != "install" && action != "play" && action != "play-installed" {
        bail!("Unknown command: {action}");
    }
    let root = PathBuf::from(&args[2]);
    std::fs::create_dir_all(&root).context("Cannot create Astra data directory")?;
    let launcher = Launcher::new(&root);
    let mut progress = |event: ProgressEvent| println!("{event:?}");
    let version_id = if action == "play-installed" {
        args[1].clone()
    } else {
        let installed =
            launcher.install_with_progress(InstallRequest::vanilla(&args[1]), &mut progress)?;
        println!("Installed {}", installed.version_id);
        installed.version_id
    };
    if action == "install" {
        return Ok(());
    }
    let version = launcher.load_version(&version_id)?;
    let nickname = args.get(3).map(String::as_str).unwrap_or("Steve");
    if nickname.is_empty()
        || nickname.len() > 16
        || !nickname
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || c == '_')
    {
        bail!("Nickname must contain 1–16 ASCII letters, digits or underscores");
    }
    let mut launch = launcher.build_launch_command_from_version(
        &version,
        LaunchOptions {
            account: astra_launcher::offline_account(nickname),
            java_executable: args.get(4).map(PathBuf::from),
            ..Default::default()
        },
    )?;
    astra_launcher::apply_offline_arguments(&mut launch.args);
    astra_launcher::apply_loader_compatibility(&root, &mut launch.args)?;
    astra_launcher::apply_macos_compatibility(&root, &mut launch.args)?;
    astra_launcher::validate_launch_arguments(&launch.args)?;
    let status = Command::new(&launch.executable)
        .args(&launch.args)
        .envs(launch.env.iter().map(|(key, value)| (key, value)))
        .current_dir(&launch.working_dir)
        .status()
        .context("Minecraft could not start; check Java path")?;
    if !status.success() {
        bail!("Minecraft exited with {status}");
    }
    Ok(())
}
