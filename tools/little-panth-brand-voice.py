#!/usr/bin/env python3
"""Generate a single reusable original synthetic childlike brand voice.
No reference voice or voice cloning. Use existing Gemini Actions secrets.
"""
import base64
import json
import os
from pathlib import Path
import subprocess
import tempfile
import time
import urllib.request
import urllib.error

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'little panth'/'brand-voice.mp3'
KEYS=('GEMINI_API_KEY2','GEMINI_API_KEY3','GEMINI_API_KEY')
MODELS=('gemini-3.8-flash-tts','gemini-3.8-flash-lite-tts')
TEXT='ਲਿਟਲ ਪੰਥ!'
STYLE=('ਮਾਂ-ਬੋਲੀ ਪੰਜਾਬੀ ਬੋਲਣ ਵਾਲੀ ਇੱਕ ਨਿੱਕੀ ਜਿਹੀ ਕੁੜੀ ਦੇ ਕਿਰਦਾਰ ਦੀ ਚੁਲਬੁਲੀ, ਖ਼ੁਸ਼, ਮਿੱਠੀ ਤੇ ਕੁਦਰਤੀ ਆਵਾਜ਼ ਵਿੱਚ ਬੋਲੋ। '
       'ਜਿਵੇਂ ਕੋਈ ਨਿੱਕੀ ਕੁੜੀ ਖ਼ੁਸ਼ੀ ਨਾਲ ਆਪਣੇ ਮਨਪਸੰਦ ਬੱਚਿਆਂ ਦੇ ਪ੍ਰੋਗਰਾਮ ਦਾ ਨਾਂ ਬੋਲਦੀ ਹੈ, ਮੁਸਕਰਾਉਂਦੇ ਹੋਏ ਜੋਸ਼ ਨਾਲ ਗੁਰਮੁਖੀ ਦੇ ਦੋਵੇਂ ਸ਼ਬਦ ਬਿਲਕੁਲ ਪੰਜਾਬੀ ਲਹਿਜ਼ੇ ਵਿੱਚ ਬੋਲੋ। '
       'ਪੰਥ ਦਾ ਉਚਾਰਨ ਸਿੱਖ ਪੰਥ ਅਤੇ ਖ਼ਾਲਸਾ ਪੰਥ ਵਾਲੇ ਸ਼ਬਦ ਵਾਂਗ ਬਿਲਕੁਲ ਸਹੀ ਪੰਜਾਬੀ ਵਿੱਚ ਕਰੋ। ਆਖ਼ਰੀ ਅੱਖਰ ਥ (ਥੱਥਾ) ਹੈ, ਤ (ਤੱਤਾ) ਨਹੀਂ। ਜੀਭ ਉੱਪਰਲੇ ਦੰਦਾਂ ਨੂੰ ਲਾ ਕੇ ਥ ਦੀ ਹਵਾ ਵਾਲੀ ਧੁਨੀ ਸਾਫ਼ ਕੱਢੋ। ਪੰਥ ਦੇ ਅੰਤ ਦੀ ਥ ਦੀ ਹਵਾ ਪੂਰੀ ਸੁਣਾਈ ਦੇਵੇ; ਅੱਖਰ ਨੂੰ ਦਬਾਓ ਜਾਂ ਛੱਡੋ ਨਾ, ਅਤੇ ਅੰਤ ਵਿੱਚ ਕੋਈ ਵਾਧੂ ਸਵਰ ਨਾ ਜੋੜੋ। ਅੰਗਰੇਜ਼ੀ ਲਹਿਜ਼ਾ ਬਿਲਕੁਲ ਨਾ ਹੋਵੇ। '
       'ਸਿਰਫ਼ ਇੱਕ ਵਾਰੀ ਲਿਟਲ ਪੰਥ ਬੋਲੋ। ਉਚਾਰਨ ਸਮਝਾਉਣ ਵਾਲੇ ਸ਼ਬਦ ਨਾ ਪੜ੍ਹੋ। ਕੋਈ ਹੋਰ ਸ਼ਬਦ, ਗਾਣਾ, ਹਾਸਾ ਜਾਂ ਸੰਗੀਤ ਨਾ ਹੋਵੇ। '
       'ਆਵਾਜ਼ ਸਾਫ਼ ਹੋਵੇ, ਕੁਦਰਤੀ ਰਫ਼ਤਾਰ ਨਾਲ, ਲਗਭਗ ਡੇਢ ਸਕਿੰਟ ਵਿੱਚ।')
CACHE_TAG='little-panth-pa-Guru-girl-v5-th'
def run():
    if OUT.exists() and OUT.stat().st_size>2048:
        metadata=subprocess.run(['ffprobe','-v','error','-show_entries',
            'format_tags=comment','-of','default=noprint_wrappers=1:nokey=1',str(OUT)],
            capture_output=True,text=True)
        if metadata.returncode==0 and metadata.stdout.strip()==CACHE_TAG:
            print('Cached Punjabi brand recording already exists.');return
        print('Replacing previous brand recording with Punjabi Gurmukhi TTS.',flush=True)
    keys=[os.environ[k].strip() for k in KEYS if os.environ.get(k,'').strip()]
    if not keys:raise SystemExit('No existing Gemini API credentials configured.')
    data=None
    for model in MODELS:
        payload={'contents':[{'role':'user','parts':[{'text':TEXT,'speech_metadata':{'style':STYLE}}]}],
                 'generationConfig':{'responseModalities':['AUDIO'],'speechConfig':{'voiceConfig':{'voice':'Kore'}}}}
        for key in keys:
            req=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',
                data=json.dumps(payload,ensure_ascii=False).encode('utf-8'),headers={'Content-Type':'application/json','x-goog-api-key':key},method='POST')
            try:
                with urllib.request.urlopen(req,timeout=120) as r:result=json.load(r)
                part=next(p['inlineData'] for p in result['candidates'][0]['content']['parts'] if p.get('inlineData',{}).get('data'))
                data=base64.b64decode(part['data'],validate=True)
                if data[:4]!=b'RIFF' or data[8:12]!=b'WAVE':raise ValueError('Unexpected audio format')
                break
            except urllib.error.HTTPError as e:
                print('Voice generation returned HTTP',e.code,'using',model,flush=True)
            except (urllib.error.URLError,ValueError,KeyError,IndexError,StopIteration):
                print('No usable audio returned by',model,flush=True)
            data=None
        if data is not None:break
    if not data:raise SystemExit('No brand voice generated; check Gemini availability.')
    with tempfile.TemporaryDirectory() as tmp:
        raw=Path(tmp)/'raw.wav';trim=Path(tmp)/'trim.wav';out=Path(tmp)/'voice.mp3'
        raw.write_bytes(data)
        subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(raw),'-af',
          'silenceremove=start_periods=1:start_duration=0.03:start_threshold=-48dB,areverse,silenceremove=start_periods=1:start_duration=0.025:start_threshold=-65dB:start_silence=0.12,areverse',
          '-ac','1','-ar','48000',str(trim)],check=True)
        duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(trim)]))
        if not .5<=duration<=4:raise ValueError('Unexpected voice duration')
        speed=max(1,duration/1.78)
        filters=[]
        while speed>2:filters.append('atempo=2');speed/=2
        filters.extend([f'atempo={speed:.4f}','loudnorm=I=-18:TP=-2:LRA=7','afade=t=in:d=0.02'])
        subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(trim),'-af',','.join(filters),'-ar','48000','-ac','1','-c:a','libmp3lame','-b:a','128k','-metadata',f'comment={CACHE_TAG}',str(out)],check=True)
        actual=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(out)]))
        if not .4<actual<=1.9 or out.stat().st_size<2048:raise ValueError('Invalid finished brand voice')
        OUT.write_bytes(out.read_bytes())
        print(f'Cached original synthetic brand voice ({actual:.2f} seconds).')
if __name__=='__main__':run()
