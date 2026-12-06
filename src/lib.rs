use anyhow::{bail, Result};
use sha2::{Digest, Sha256};
use std::{io::Read, path::Path, time::Duration};
pub fn offline_account(nickname: &str) -> mc_launcher_core::account::Account {
    let hash: [u8; 16] = md5::Md5::digest(format!("OfflinePlayer:{nickname}").as_bytes()).into();
    mc_launcher_core::account::Account::Offline {
        username: nickname.into(),
        uuid: uuid::Builder::from_md5_bytes(hash).into_uuid().to_string(),
    }
}

pub fn apply_offline_arguments(args: &mut [String]) {
    if let Some(index) = args.iter().position(|a| a == "--userType") {
        if let Some(value) = args.get_mut(index + 1) {
            *value = "legacy".into();
        }
    }
}
pub fn apply_loader_compatibility(root: &Path, args: &mut [String]) -> Result<()> {
    if !args
        .iter()
        .any(|a| a == "cpw.mods.bootstraplauncher.BootstrapLauncher")
    {
        return Ok(());
    }
    let Some(index) = args.iter().position(|a| a == "-cp" || a == "-classpath") else {
        bail!("Forge classpath отсутствует");
    };
    let classpath = args
        .get(index + 1)
        .ok_or_else(|| anyhow::anyhow!("Forge classpath отсутствует"))?;
    // The inherited vanilla jar stays on the bootstrap classpath, but must not
    // become a second Java module beside Forge's transformed Minecraft module.
    let jars = std::env::split_paths(classpath)
        .filter(|p| p.starts_with(root.join("versions")))
        .filter_map(|p| p.file_name().map(|n| n.to_string_lossy().into_owned()))
        .collect::<Vec<_>>();
    let ignore = args
        .iter_mut()
        .find(|a| a.starts_with("-DignoreList="))
        .ok_or_else(|| anyhow::anyhow!("Forge ignoreList отсутствует"))?;
    for jar in jars {
        if !ignore
            .trim_start_matches("-DignoreList=")
            .split(',')
            .any(|v| v == jar)
        {
            ignore.push(',');
            ignore.push_str(&jar);
        }
    }
    Ok(())
}
pub fn validate_launch_arguments(args: &[String]) -> Result<()> {
    for option in [
        "--gameDir",
        "--assetsDir",
        "--assetIndex",
        "--username",
        "--uuid",
        "--accessToken",
        "--version",
    ] {
        if args
            .iter()
            .filter(|a| a.as_str() == option || a.starts_with(&format!("{option}=")))
            .count()
            > 1
        {
            bail!("Аргумент {option} повторяется: конфликт метаданных профиля или загрузчика");
        }
    }
    Ok(())
}
#[cfg(test)]
mod argument_tests {
    #[test]
    fn offline_identity_is_stable_and_compatible_with_minecraft() {
        assert_eq!(
            super::offline_account("Steve").uuid(),
            "5627dd98-e6be-3c21-b8a8-e92344183641"
        );
        assert_eq!(
            super::offline_account("Steve"),
            super::offline_account("Steve")
        );
        assert_ne!(
            super::offline_account("Steve"),
            super::offline_account("steve")
        );
        let mut args = vec!["--userType".into(), "msa".into()];
        super::apply_offline_arguments(&mut args);
        assert_eq!(args[1], "legacy");
    }
    #[test]
    fn inherited_vanilla_jar_is_ignored_by_forge_module_scanner() {
        let root = std::env::temp_dir().join("astra-classpath");
        let cp = std::env::join_paths([
            root.join("libraries/forge.jar"),
            root.join("versions/1.20.1/1.20.1.jar"),
        ])
        .unwrap()
        .to_string_lossy()
        .into_owned();
        let mut args = vec![
            "-DignoreList=forge-,1.20.1-forge.jar".into(),
            "-cp".into(),
            cp,
            "cpw.mods.bootstraplauncher.BootstrapLauncher".into(),
        ];
        super::apply_loader_compatibility(&root, &mut args).unwrap();
        assert_eq!(args[0], "-DignoreList=forge-,1.20.1-forge.jar,1.20.1.jar");
        super::apply_loader_compatibility(&root, &mut args).unwrap();
        assert_eq!(args[0].matches(",1.20.1.jar").count(), 1);
    }
    #[test]
    fn duplicate_standard_arguments_are_rejected() {
        assert!(super::validate_launch_arguments(&[
            "--gameDir".into(),
            "world".into(),
            "--gameDir=other".into()
        ])
        .is_err());
        assert!(super::validate_launch_arguments(&[
            "--gameDir".into(),
            "world".into(),
            "--fml.mcVersion".into(),
            "1.21.1".into()
        ])
        .is_ok());
    }
}
pub fn apply_macos_compatibility(root: &Path, args: &mut [String]) -> Result<()> {
    if !cfg!(target_os = "macos") {
        return Ok(());
    }
    let Some(index) = args.iter().position(|a| a == "-cp" || a == "-classpath") else {
        return Ok(());
    };
    let Some(classpath) = args.get_mut(index + 1) else {
        bail!("Missing Java classpath");
    };
    if !classpath.contains("/jna/5.12.1/") {
        return Ok(());
    }
    const HASH: &str = "66d4f819a062a51a1d5627bffc23fac55d1677f0e0a1feba144aabdd670a64bb";
    let target = root.join("compatibility/jna-5.13.0.jar");
    let check = |bytes: &[u8]| -> bool {
        Sha256::digest(bytes)
            .iter()
            .map(|b| format!("{b:02x}"))
            .collect::<String>()
            == HASH
    };
    if !std::fs::read(&target).is_ok_and(|b| check(&b)) {
        let client = reqwest::blocking::Client::builder()
            .timeout(Duration::from_secs(120))
            .build()?;
        let mut bytes = Vec::new();
        client
            .get("https://libraries.minecraft.net/net/java/dev/jna/jna/5.13.0/jna-5.13.0.jar")
            .send()?
            .error_for_status()?
            .take(4 * 1024 * 1024)
            .read_to_end(&mut bytes)?;
        if !check(&bytes) {
            bail!("JNA compatibility SHA-256 mismatch");
        }
        std::fs::create_dir_all(root.join("compatibility"))?;
        std::fs::write(&target, bytes)?;
    }
    let paths = std::env::split_paths(classpath)
        .map(|p| {
            if p.to_string_lossy().contains("/jna/5.12.1/") {
                target.clone()
            } else {
                p
            }
        })
        .collect::<Vec<_>>();
    *classpath = std::env::join_paths(paths)?.to_string_lossy().into_owned();
    Ok(())
}
