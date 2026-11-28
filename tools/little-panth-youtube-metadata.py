#!/usr/bin/env python3
"""Metadata-only edit of an existing, uniquely identified owned YouTube upload."""
import datetime as dt
import hashlib
import importlib.util
import json
import logging
import os
import re
import sys
from pathlib import Path
from little_panth_seo import with_chapters, existing_chapters

spec=importlib.util.spec_from_file_location("lp_production",Path(__file__).with_name("little-panth-production.py"))
production=importlib.util.module_from_spec(spec)
spec.loader.exec_module(production)
spec=importlib.util.spec_from_file_location("lp_youtube",Path(__file__).with_name("little-panth-youtube.py"))
uploader=importlib.util.module_from_spec(spec)
spec.loader.exec_module(uploader)

def fingerprint(id):
    return hashlib.sha256(id.encode("ascii")).hexdigest()

def duration(value):
    m=re.fullmatch(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?",value or "")
    if not m:return -1
    return sum(int(x or 0)*factor for x,factor in zip(m.groups(),(3600,60,1)))

def locate(api,entry,fields):
    channels=api.channels().list(part="contentDetails",mine=True).execute().get("items",[])
    if len(channels)!=1:
        raise ValueError("Authorize the correct Little Panth YouTube channel")
    channel=channels[0]
    playlist=channel["contentDetails"]["relatedPlaylists"]["uploads"]
    expected=entry.get("youtubeUpload",{}).get("videoFingerprint")
    original=fields["currentYoutubeTitle"] or entry.get("youtubeTitle") or uploader.default_title(entry["name"])
    token=None
    matches=[]
    for _ in range(100):
        params={"part":"contentDetails","playlistId":playlist,"maxResults":50}
        if token:params["pageToken"]=token
        page=api.playlistItems().list(**params).execute()
        ids=[p["contentDetails"]["videoId"] for p in page.get("items",[])]
        if expected:
            ids=[i for i in ids if fingerprint(i)==expected]
        if ids:
            videos=api.videos().list(part="snippet,contentDetails",id=",".join(ids)).execute().get("items",[])
            for v in videos:
                if v["snippet"]["channelId"]!=channel["id"]:continue
                if expected:
                    if fingerprint(v["id"])==expected:return v
                elif v["snippet"]["title"]==original and abs(duration(v["contentDetails"].get("duration"))-entry["seconds"])<=3:
                    matches.append(v)
        token=page.get("nextPageToken")
        if not token:break
    else:
        raise ValueError("Too many uploads to confirm a unique match; use YouTube Studio")
    if len(matches)!=1:
        raise ValueError("Cannot uniquely match the uploaded video. Check its current exact title in YouTube Studio.")
    return matches[0]

def update(entry,fields):
    from google.auth.transport.requests import Request
    from google.oauth2.credentials import Credentials
    from googleapiclient.discovery import build
    from googleapiclient.errors import HttpError
    logging.getLogger("googleapiclient").setLevel(logging.CRITICAL)
    logging.getLogger("google.auth").setLevel(logging.CRITICAL)
    token=os.environ.get("YOUTUBE_METADATA_REFRESH_TOKEN","").strip()
    if not token:raise ValueError("Add YOUTUBE_METADATA_REFRESH_TOKEN with youtube.force-ssl authorization")
    try:
        creds=Credentials(token=None,refresh_token=token,token_uri="https://oauth2.googleapis.com/token",client_id=os.environ["YOUTUBE_CLIENT_ID"].strip(),client_secret=os.environ["YOUTUBE_CLIENT_SECRET"].strip(),scopes=["https://www.googleapis.com/auth/youtube.force-ssl"])
        creds.refresh(Request())
        api=build("youtube","v3",credentials=creds,cache_discovery=False)
        video=locate(api,entry,fields)
        old=video["snippet"]
        snippet={"title":fields["youtubeTitle"],"description":with_chapters(fields["youtubeDescription"],existing_chapters(old.get("description",""))),"tags":[t.strip() for t in fields["youtubeTags"].split(",") if t.strip()],"categoryId":old["categoryId"],"defaultLanguage":old.get("defaultLanguage") or "en"}
        # Intentionally request snippet ONLY. Never update privacy, audience, publishing schedule or the video file.
        result=api.videos().update(part="snippet",body={"id":video["id"],"snippet":snippet}).execute()
        if result.get("id")!=video["id"]:raise ValueError("YouTube did not confirm the intended edit")
    except HttpError as exc:
        raise ValueError("YouTube metadata update failed (HTTP "+str(exc.resp.status)+"). Check channel and metadata permission.") from None
    except ValueError:
        raise
    except Exception as exc:
        raise ValueError("Metadata update could not be confirmed ("+type(exc).__name__+")") from None
    production.output({"video_fingerprint":fingerprint(video["id"])})
    print("YouTube confirmed title, description and tags update. No video upload or privacy change.")

def record(db,entry,fields):
    fp=os.environ.get("VIDEO_FINGERPRINT","")
    if not re.fullmatch(r"[a-f0-9]{64}",fp):raise ValueError("Missing verified video fingerprint")
    entry.update({k:fields[k] for k in ("youtubeTitle","youtubeDescription","youtubeTags")})
    entry["youtubeUpload"].update(videoFingerprint=fp,metadataUpdatedAt=production.now())
    production.save_db(db)

if __name__=="__main__":
    try:
        db=production.load_db()
        entry,fields=production.metadata_entry(json.loads(os.environ["REQUEST"]),db)
        if sys.argv[1]=="update":update(entry,fields)
        elif sys.argv[1]=="record":record(db,entry,fields)
        else:raise ValueError("Unknown operation")
    except ValueError as exc:raise SystemExit(str(exc)) from None
    except Exception as exc:raise SystemExit("Metadata operation failed: "+type(exc).__name__) from None
