#!/usr/bin/env bash
set -euo pipefail
if [[ "$(uname -s)" != Darwin ]]; then
  echo 'This script packages the macOS debug build.' >&2
  exit 1
fi
task_root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$task_root/desktop"
npx --yes @tauri-apps/cli@2 build --debug --bundles app --ci
task_app="$task_root/target/debug/bundle/macos/Astra Launcher.app"
# Development signing makes the copied bundle internally consistent. Public
# distribution still needs a Developer ID signature and notarization.
codesign --force --deep --sign - "$task_app"
codesign --verify --deep --strict "$task_app"
task_dmg_stage="$(mktemp -d /tmp/astra-dmg-stage.XXXXXX)"
trap 'rm -rf "$task_dmg_stage"' EXIT
ditto "$task_app" "$task_dmg_stage/Astra Launcher.app"
ln -s /Applications "$task_dmg_stage/Applications"
task_dmg="$task_root/target/debug/bundle/dmg/Astra Launcher_0.1.0_$(uname -m).dmg"
mkdir -p "$(dirname "$task_dmg")"
hdiutil create -volname 'Astra Launcher' -srcfolder "$task_dmg_stage" -ov -format UDZO "$task_dmg"
hdiutil verify "$task_dmg"
echo "$task_dmg"
