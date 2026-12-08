#!/usr/bin/env bash
set -euo pipefail
src=$(cd "$(dirname "$0")" && pwd)
repo=$(git -C "$src" rev-parse --show-toplevel)
revision=$(git -C "$repo" rev-parse --short HEAD)
sdk=${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Android/Sdk}}
bt="$sdk/build-tools/35.0.0"
jar="$sdk/platforms/android-35/android.jar"
out=$(mktemp -d)
cd "$out"
mkdir -p classes dex assets
sed "s/BUILD_REVISION/$revision/" "$src/AndroidManifest.xml" > AndroidManifest.xml
python3 - "$repo" <<'PY'
from pathlib import Path
import shutil, sys
repo=Path(sys.argv[1])
assets=Path("assets")
def copy(path):
    dest=assets/path
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(repo/path, dest)
copy(Path("missions/delivery-camera.js"))
game=Path("little panth/rasgolla-chase")
for path in (repo/game).rglob("*"):
    rel=path.relative_to(repo/game)
    if path.is_file() and rel.parts[0] not in {"tools","story-cast"}: copy(game/rel)
path=assets/game/"index.html"
path.write_text(path.read_text().replace('</style>', '#cap{display:none!important}</style>',1))
PY
javac --release 8 -classpath "$jar" -d classes "$src/Game.java"
"$bt/d8" --lib "$jar" --min-api 23 --output dex classes/org/umto/rasgollachase/*.class
"$bt/aapt2" link -I "$jar" --manifest AndroidManifest.xml -A assets -o unsigned.apk
python3 -c 'import zipfile; z=zipfile.ZipFile("unsigned.apk","a"); z.write("dex/classes.dex","classes.dex"); z.close()'
"$bt/zipalign" -f 4 unsigned.apk aligned.apk
"$bt/apksigner" sign --ks "$HOME/.android/debug.keystore" --ks-key-alias androiddebugkey --ks-pass pass:android --out RasgollaChase.apk aligned.apk
echo "Built $out/RasgollaChase.apk"
adb install --no-incremental -r RasgollaChase.apk
adb shell am start -W -n org.umto.rasgollachase/.Game
adb shell dumpsys package org.umto.rasgollachase | grep -F "versionName=$revision"
