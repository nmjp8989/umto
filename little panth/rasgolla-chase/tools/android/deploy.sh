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
from html.parser import HTMLParser
from pathlib import Path
import shutil, sys
from urllib.parse import urlsplit, unquote
repo=Path(sys.argv[1])
assets=Path("assets")
def copy(path):
    dest=assets/path
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(repo/path, dest)
class Dependencies(HTMLParser):
    def handle_starttag(self,tag,attrs):
        attrs=dict(attrs)
        ref=attrs.get("src") if tag=="script" else attrs.get("href") if tag=="link" else None
        if ref:
            url=urlsplit(ref)
            path=Path(unquote(url.path).lstrip("/"))
            if not url.netloc and not url.scheme and (repo/path).is_file(): copy(path)
copy(Path("index.html"))
copy(Path("missions/delivery-camera.js"))
copy(Path("characters/arms/renderer.js"))
Dependencies().feed((repo/"index.html").read_text())
game=Path("little panth/rasgolla-chase")
for file in (repo/game).rglob("*"):
    path=file.relative_to(repo)
    if file.is_file() and "tools" not in path.parts: copy(path)
for filename,other,label in [("ink-preview.html","index.html","Play PixiJS version"),("index.html","ink-preview.html","Open Far Side preview")]:
    path=assets/game/filename
    html=path.read_text().replace('</style>', '#cap{display:none!important}</style>',1)
    start=html.index('<button id="quick-chase"')
    end=html.index('</button>',start)+len('</button>')
    path.write_text(html[:end]+f'<a href="{other}">{label}</a>'+html[end:])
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
