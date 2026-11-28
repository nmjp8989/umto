#!/usr/bin/env python3
"""Upload a completed Little Panth MP4 privately, never re-render or publish it."""
import datetime as dt
import hashlib
import json
import logging
import os
import pathlib
import re
import subprocess
import sys
from little_panth_seo import effective, with_chapters

DB=pathlib.Path("little panth/production-db.json")
NAME=re.compile(r"[A-Za-z0-9][A-Za-z0-9_-]{0,79}")
RUN=re.compile(r"[0-9]{1,20}")
SCOPE="https://www.googleapis.com/auth/youtube.upload"

def now():
    return dt.datetime.now(dt.timezone.utc).isoformat(timespec="milliseconds").replace("+00:00","Z")

def output(k,v):
    with open(os.environ["GITHUB_OUTPUT"],"a",encoding="utf-8") as f:
        print(k+"="+str(v),file=f)

def entry(required=True):
    run=os.environ.get("SOURCE_RUN_ID","")
    if not RUN.fullmatch(run):
        raise ValueError("Invalid source render run ID")
    db=json.loads(DB.read_text(encoding="utf-8"))
    records=[e for e in db["exports"] if e.get("kind")=="github" and str(e.get("runId"))==run]
    if not records and not required:
        return db,None
    if len(records)!=1:
        raise ValueError("No unique completed MP4 in the production tracker")
    e=records[0]
    name=e.get("name","")
    if not NAME.fullmatch(name) or e.get("filename")!=name+".mp4" or not RUN.fullmatch(str(e.get("artifactId",""))):
        raise ValueError("Invalid export record")
    return db,e

def github_json(path):
    # GitHub CLI receives GH_TOKEN through the environment, never command arguments.
    return json.loads(subprocess.check_output(["gh","api",path],stderr=subprocess.DEVNULL))

def plan():
    manual=os.environ.get("SOURCE_EVENT")=="workflow_dispatch"
    output("ready","false")
    db,e=entry(required=manual)
    if e is None:
        print("No completed video record for this run; nothing to upload.")
        return
    state=e.get("youtubeUpload",{}).get("status")
    if state=="private":
        print("This MP4 was already uploaded; no duplicate will be created.")
        return
    if manual:
        if os.environ.get("CONFIRM_UPLOAD")!="true":
            raise ValueError("Confirm that the correct channel is selected and no copy already exists")
    elif not e.get("youtubeRequested") or state in ("uploading","needs_review"):
        print("No automatic upload requested, or a prior attempt needs owner review.")
        return
    repo=os.environ["GITHUB_REPOSITORY"]
    run=str(e["runId"])
    info=github_json("repos/"+repo+"/actions/runs/"+run)
    if info.get("conclusion")!="success" or info.get("event")!="workflow_dispatch" or info.get("head_branch")!="main" or not info.get("path","").split("@")[0].endswith("/little-panth-compilation.yml"):
        raise ValueError("The source must be a successful owner-requested compilation from main")
    data=github_json("repos/"+repo+"/actions/runs/"+run+"/artifacts?name="+e["name"])
    a=next((x for x in data.get("artifacts",[]) if str(x.get("id"))==str(e["artifactId"]) and x.get("name")==e["name"]),None)
    if not a or a.get("expired"):
        raise ValueError("The MP4 artifact is missing or expired")
    output("name",e["name"])
    output("ready","true")

def mark(state):
    db,e=entry()
    old=e.get("youtubeUpload",{}).get("status")
    if old=="private":
        if state=="private":return
        raise ValueError("Video was already uploaded; refusing duplicate")
    if state not in ("uploading","private","needs_review"):
        raise ValueError("Invalid upload status")
    if state!="uploading" and old!="uploading":
        raise ValueError("Upload did not start")
    e["youtubeUpload"]={"status":state,"updatedAt":now()}
    if state=="private":
        e["youtubeUpload"]["thumbnail"]=os.environ.get("THUMBNAIL_RESULT")=="true"
        fingerprint=os.environ.get("VIDEO_FINGERPRINT","")
        if re.fullmatch(r"[0-9a-f]{64}",fingerprint):
            e["youtubeUpload"]["videoFingerprint"]=fingerprint
    db["updatedAt"]=now()
    DB.write_text(json.dumps(db,ensure_ascii=False,indent=2,sort_keys=True)+"\n",encoding="utf-8")

def clean_text(s):
    return str(s).replace("<","").replace(">","").strip()

def default_title(name):
    label=re.sub(r"[_-]+"," ",name).strip()
    volume=re.search(r"(?:vol(?:ume)?)[ _-]*(\d+)",name,re.I)
    if "aesop" in name.lower():
        part=" | Volume "+volume.group(1) if volume else ""
        return "Aesop's Fables in Punjabi"+part+" | Little Panth"
    if volume:
        return "Punjabi Animated Stories | Volume "+volume.group(1)+" | Little Panth"
    return (label+" | Punjabi Stories | Little Panth")[:100]

def safe_description(chapters):
    intro="Punjabi animated stories for children from Little Panth.\nਪੰਜਾਬੀ ਬੱਚਿਆਂ ਲਈ ਸਿੱਖਿਆਦਾਇਕ ਕਹਾਣੀਆਂ।"
    text=intro+("\n\nChapters:\n"+clean_text(chapters) if chapters.strip() else "")
    return text.encode("utf-8")[:4900].decode("utf-8",errors="ignore")

def upload():
    from google.auth.transport.requests import Request
    from google.oauth2.credentials import Credentials
    from googleapiclient.discovery import build
    from googleapiclient.http import MediaFileUpload
    from googleapiclient.errors import HttpError
    from PIL import Image
    # Some client retry logs include the private resumable-upload session URI.
    logging.getLogger('googleapiclient').setLevel(logging.CRITICAL)
    logging.getLogger('google.auth').setLevel(logging.CRITICAL)
    db,e=entry()
    if e.get("youtubeUpload",{}).get("status")!="uploading":
        raise ValueError("Upload not reserved in production tracker")
    root=pathlib.Path("youtube-release").resolve()
    video=(root/e["filename"]).resolve()
    if video.parent!=root or not video.is_file() or video.stat().st_size<=0:
        raise ValueError("Finished MP4 was not downloaded")
    chapters=root/"chapters.txt"
    seo=effective(e)
    title=seo["youtubeTitle"]
    description=with_chapters(seo["youtubeDescription"],chapters.read_text(encoding="utf-8") if chapters.is_file() else "")
    keys={k:os.environ.get(k,"").strip() for k in ("YOUTUBE_CLIENT_ID","YOUTUBE_CLIENT_SECRET","YOUTUBE_REFRESH_TOKEN")}
    if not all(keys.values()):
        raise ValueError("Configure all three YouTube Actions secrets")
    credentials=Credentials(token=None,refresh_token=keys["YOUTUBE_REFRESH_TOKEN"],token_uri="https://oauth2.googleapis.com/token",client_id=keys["YOUTUBE_CLIENT_ID"],client_secret=keys["YOUTUBE_CLIENT_SECRET"],scopes=[SCOPE])
    # Fail closed: every videos.insert request explicitly sets Private and no notification.
    body={"snippet":{"title":title,"description":description,"categoryId":"27","defaultLanguage":"en","tags":[t.strip() for t in seo["youtubeTags"].split(",") if t.strip()]},"status":{"privacyStatus":"private","selfDeclaredMadeForKids":True}}
    try:
        credentials.refresh(Request())
        youtube=build("youtube","v3",credentials=credentials,cache_discovery=False)
        req=youtube.videos().insert(part="snippet,status",body=body,notifySubscribers=False,media_body=MediaFileUpload(str(video),mimetype="video/mp4",chunksize=8*1024*1024,resumable=True))
        result=None
        last=-1
        while result is None:
            progress,result=req.next_chunk(num_retries=5)
            if progress:
                pct=int(progress.progress()*100)
                if pct//10!=last:
                    print("YouTube upload progress:",pct,"%",flush=True)
                    last=pct//10
    except HttpError as exc:
        raise ValueError("YouTube API returned HTTP "+str(exc.resp.status)+". Check authorization, channel eligibility and Studio before retrying.") from None
    except Exception as exc:
        raise ValueError("YouTube authorization or upload was not confirmed ("+type(exc).__name__+"). Check YouTube Studio before retrying.") from None
    video_id=result.get("id","")
    if not re.fullmatch(r"[A-Za-z0-9_-]{11}",video_id) or result.get("status",{}).get("privacyStatus")!="private":
        raise ValueError("Upload response did not confirm Private; check YouTube Studio before retrying")
    # Do not expose the private video ID, OAuth token, or upload session URL in logs.
    output("video_fingerprint",hashlib.sha256(video_id.encode("ascii")).hexdigest())
    output("uploaded","true")
    print("YouTube confirmed a private video upload.")
    thumb=False
    try:
        src=root/"thumbnail.png"
        if src.is_file():
            target=root/"youtube-thumbnail.jpg"
            with Image.open(src) as image:
                image=image.convert("RGB")
                image.thumbnail((1280,720),Image.Resampling.LANCZOS)
                image.save(target,"JPEG",quality=90,optimize=True)
            if target.stat().st_size<=2*1024*1024:
                youtube.thumbnails().set(videoId=video_id,media_body=MediaFileUpload(str(target),mimetype="image/jpeg")).execute(num_retries=2)
                thumb=True
    except HttpError as exc:
        print("Video uploaded; YouTube rejected the custom thumbnail (HTTP "+str(exc.resp.status)+"). Check channel custom-thumbnail eligibility in YouTube Studio.")
    except Exception:
        print("Video uploaded; custom thumbnail was not accepted. Set it manually in YouTube Studio.")
    output("thumbnail","true" if thumb else "false")

def main():
    cmd=sys.argv[1]
    if cmd=="plan":plan()
    elif cmd=="mark":mark(sys.argv[2])
    elif cmd=="upload":upload()
    else:raise ValueError("Unknown operation")

if __name__=="__main__":
    try:main()
    except ValueError as exc:raise SystemExit(str(exc)) from None
    except Exception as exc:raise SystemExit("YouTube workflow error: "+type(exc).__name__) from None
