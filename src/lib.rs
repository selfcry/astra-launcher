use anyhow::{bail, Result};
use sha2::{Digest, Sha256};
use std::{io::Read, path::Path, time::Duration};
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
