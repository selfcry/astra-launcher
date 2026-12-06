use anyhow::{bail, Context, Result};
use mc_launcher_core::{
    install::{
        client::install_version_files,
        loader::{run_loader_installer, InstallerInvocation},
    },
    loader::{forge, neoforge, LoaderKind},
    prelude::*,
};
use sha1::{Digest, Sha1};
use std::{io::Read, path::Path};

fn neo_prefix(mc: &str) -> Result<String> {
    let parts = mc.split('.').collect::<Vec<_>>();
    if parts.len() < 2 || parts[0] != "1" {
        bail!("Для этой версии Minecraft нет правила NeoForge");
    }
    let minor: u32 = parts[1].parse()?;
    if minor < 20 {
        bail!("NeoForge требует Minecraft 1.20 или новее");
    }
    Ok(format!("{}.{}.", minor, parts.get(2).unwrap_or(&"0")))
}
fn numeric(value: &str) -> Vec<u64> {
    value
        .split(['.', '-'])
        .map(|s| s.parse().unwrap_or(0))
        .collect()
}
pub fn install(root: &Path, mc: &str, kind: &str) -> Result<String> {
    let launcher = Launcher::new(root);
    launcher.install_with_progress(InstallRequest::vanilla(mc), &mut crate::operations::report)?;
    let (release, url, id, loader) = if kind == "forge" {
        let release = forge::list_forge_versions()?
            .into_iter()
            .filter(|v| v.starts_with(&format!("{mc}-")))
            .max_by_key(|s| numeric(s))
            .context("Для этой версии нет Forge")?;
        let id = forge::forge_installed_version_id(&release)?;
        let url = forge::installer_url(&release);
        (release, url, id, LoaderKind::Forge)
    } else {
        let prefix = neo_prefix(mc)?;
        let release = neoforge::list_neoforge_versions()?
            .into_iter()
            .filter(|v| v.starts_with(&prefix) && !v.contains("beta"))
            .max_by_key(|s| numeric(s))
            .context("Для этой версии нет стабильной NeoForge")?;
        let id = neoforge::neoforge_installed_version_id(mc, &release);
        let url = neoforge::installer_url(&release);
        (release, url, id, LoaderKind::NeoForge)
    };
    if !root
        .join("versions")
        .join(&id)
        .join(format!("{id}.json"))
        .exists()
    {
        crate::operations::stage(&format!("Установка {kind} {release}"));
        let http = crate::runtime::client()?;
        let checksum = http
            .get(format!("{url}.sha1"))
            .send()?
            .error_for_status()?
            .text()?;
        let expected = checksum
            .split_whitespace()
            .next()
            .context("Нет контрольной суммы загрузчика")?;
        if expected.len() != 40 || !expected.chars().all(|c| c.is_ascii_hexdigit()) {
            bail!("Некорректная контрольная сумма загрузчика");
        }
        let mut bytes = Vec::new();
        http.get(&url)
            .send()?
            .error_for_status()?
            .take(64 * 1024 * 1024 + 1)
            .read_to_end(&mut bytes)?;
        if bytes.len() > 64 * 1024 * 1024 {
            bail!("Слишком большой установщик");
        }
        let actual: String = Sha1::digest(&bytes)
            .iter()
            .map(|b| format!("{b:02x}"))
            .collect();
        if actual != expected.to_lowercase() {
            bail!("Контрольная сумма установщика не совпала");
        }
        let folder = root.join("installers");
        std::fs::create_dir_all(&folder)?;
        let archive = folder.join(format!("{kind}-{release}.jar"));
        std::fs::write(&archive, bytes)?;
        let required = crate::runtime::java_major(root, mc)?;
        let java = crate::runtime::ensure_java(&root.join("runtime"), required)?;
        crate::runtime::check_java(&java, required)?;
        if !root.join("launcher_profiles.json").exists() {
            std::fs::write(root.join("launcher_profiles.json"), b"{\"profiles\":{}}")?;
        }
        run_loader_installer(&InstallerInvocation {
            loader,
            java_executable: java,
            installer_path: archive,
            minecraft_dir: root.to_path_buf(),
        })?;
    }
    let version = launcher.load_version(&id)?;
    install_version_files(&version, root, &mut crate::operations::report)?;
    Ok(id)
}
#[cfg(test)]
mod tests {
    #[test]
    #[ignore = "Downloads and executes an official Forge installer"]
    fn real_forge_install() {
        let root = std::env::var_os("ASTRA_TEST_GAME_ROOT")
            .expect("Set ASTRA_TEST_GAME_ROOT to a test Minecraft directory");
        let root = std::path::PathBuf::from(root);
        let id = super::install(&root, "1.20.1", "forge").expect("Forge installation");
        assert!(root
            .join("versions")
            .join(&id)
            .join(format!("{id}.json"))
            .is_file());
    }
    #[test]
    fn neoforge_mapping() {
        assert_eq!(super::neo_prefix("1.21.1").unwrap(), "21.1.");
        assert_eq!(super::neo_prefix("1.20.4").unwrap(), "20.4.");
        assert!(super::neo_prefix("1.19.4").is_err());
        assert!(super::numeric("21.1.100") > super::numeric("21.1.9"));
    }
}
