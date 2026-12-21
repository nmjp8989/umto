"""Story-specific YouTube metadata; no generative API calls or credentials."""
import re
from html import unescape
from pathlib import Path

CAT=Path("little panth/all-missions.html")
HASHTAGS="#PunjabiStories #ReadAlongPunjabi #LittlePanth #PunjabiStory #BedtimeStories #Punjabi #Sikh #PunjabiKidsStory #PunjabiKahani #PunjabiKahaniyan #PunjabiKids #PunjabiCartoons #PunjabiAnimation #PunjabiFairyTales #PunjabiMoralStories #PunjabiLearning #LearnPunjabi #PunjabiForKids #PunjabiReading #Gurmukhi #LearnGurmukhi #PunjabiEducation #PunjabiCulture #PunjabiHeritage #SikhKids #SikhChildren #SikhStories #Sikhi #PunjabiParents #PunjabiFamilies #KidsStories #MoralStories #AnimatedStories #ReadAlong #StoryTime #KidsLearning #EducationalVideos #AesopsFables #AnimalStories #StoriesForKids #KidsAnimation #BedtimeStoriesForKids #PunjabiLanguage #PunjabiDiaspora #ਪੰਜਾਬੀ #ਪੰਜਾਬੀਕਹਾਣੀਆਂ #ਪੰਜਾਬੀਕਹਾਣੀ #ਬਾਲਕਹਾਣੀਆਂ #ਗੁਰਮੁਖੀ #ਪੰਜਾਬੀਸਿੱਖੋ"

def mp4_metadata():
    return ["-metadata", "description="+HASHTAGS, "-metadata", "comment="+HASHTAGS]

BASE_TAGS=["Little Panth","Read Along Punjabi Stories","Punjabi stories for kids","Punjabi animated stories","Punjabi moral stories","Gurmukhi reading","Punjabi kahaniyan","Learn Punjabi","ਪੰਜਾਬੀ ਕਹਾਣੀਆਂ","ਬੱਚਿਆਂ ਦੀਆਂ ਕਹਾਣੀਆਂ"]

def clean(s):
    return unescape(re.sub(r"<[^>]+>","",s)).strip()

def catalogue(ids):
    text=CAT.read_text(encoding="utf-8")
    rows={}
    for row in re.findall(r"<tr\b[^>]*>.*?</tr>",text,re.S):
        m=re.search(r'href="mission-(\d{3})/">([^<]+)</a>',row)
        if not m:continue
        pa=re.search(r'<span lang="pa"[^>]*>(.*?)</span>',row,re.S)
        source=re.search(r'data-source="([^"]+)"',row)
        rows[m[1]]={"en":clean(m[2]),"pa":clean(pa[1]) if pa else "","source":clean(source[1]) if source else ""}
    return [rows.get(i,{"en":"Mission "+i,"pa":"","source":""}) for i in ids]

def tag_cost(tags):
    return sum(len(t)+(2 if " " in t else 0) for t in tags)+max(0,len(tags)-1)

def unique_tags(tags):
    out=[]
    seen=set()
    for t in tags:
        t=t.strip()
        if not t or t.casefold() in seen:continue
        if tag_cost(out+[t])>500:continue
        out.append(t);seen.add(t.casefold())
    return out

def defaults(ids):
    stories=catalogue(ids)
    n=len(stories)
    aesop=bool(stories) and all(s["source"]=="Aesop" for s in stories)
    if n==1:
        s=stories[0]
        lead=s["en"]+(" | "+s["pa"] if s["pa"] else "")
        title=lead+" | Read Along Punjabi Stories | Little Panth"
        if len(title)>100:title=s["en"]+" | Read Along Punjabi Stories | Little Panth"
        if len(title)>100:title=s["en"][:55].rstrip()+" | Read Along Punjabi Stories | Little Panth"
        names=s["en"]+(" ("+s["pa"]+")" if s["pa"] else "")
        description="Enjoy "+names+", "+("a classic fable by Aesop" if aesop else "an animated story")+" in Punjabi from Little Panth. Listen to the narration and read along with the Gurmukhi text."
    else:
        title=f"{n} Read Along Punjabi Stories | "+("Aesop's Fables" if aesop else "Animated Stories for Kids")+" | Little Panth"
        names="\n".join(s["en"]+(" ("+s["pa"]+")" if s["pa"] else "") for s in stories)
        description=f"Enjoy {n} animated Punjabi stories from Little Panth. Listen to the narration and follow the Gurmukhi text.\n\nStories in this collection:\n"+names
    description+="\n\nਲਿਟਲ ਪੰਥ ਨਾਲ ਪੰਜਾਬੀ ਕਹਾਣੀਆਂ ਸੁਣੋ ਅਤੇ ਗੁਰਮੁਖੀ ਪੜ੍ਹੋ। ਬੱਚਿਆਂ ਲਈ ਮਨੋਰੰਜਕ ਅਤੇ ਸਿੱਖਿਆਦਾਇਕ ਕਹਾਣੀਆਂ।\n\nPerfect for families practising Punjabi listening and Gurmukhi reading."
    suffix="\n\n"+HASHTAGS
    budget=4000-len(suffix.encode("utf-8"))
    if len(description.encode("utf-8"))>budget:
        description=description.encode("utf-8")[:budget].decode("utf-8","ignore").rsplit("\n",1)[0]
    description+=suffix
    tags=unique_tags(BASE_TAGS+(["Aesop's fables in Punjabi","Aesop fables"] if aesop else [])+[t for s in stories for t in (s["en"],s["pa"])])
    return {"youtubeTitle":title,"youtubeDescription":description,"youtubeTags":", ".join(tags)}

def validate_fields(req):
    fields={}
    for k,limit in (("youtubeTitle",100),("youtubeDescription",4000),("youtubeTags",1000),("currentYoutubeTitle",100)):
        value=req.get(k,"")
        if not isinstance(value,str) or "<" in value or ">" in value or any(ord(c)<32 and not (k=="youtubeDescription" and c in "\n\t\r") for c in value):
            raise ValueError("Invalid "+k)
        if (len(value.encode("utf-8")) if k=="youtubeDescription" else len(value))>limit:
            raise ValueError(k+" is too long")
        fields[k]=value.strip()
    tags=[t.strip() for t in fields["youtubeTags"].split(",") if t.strip()]
    if tag_cost(tags)>500:raise ValueError("YouTube tags exceed the 500-character limit")
    fields["youtubeTags"]=", ".join(tags)
    return fields

def effective(entry,fields=None):
    data=defaults(entry["episodes"])
    supplied=validate_fields(fields if fields is not None else entry)
    for k in data:
        if supplied[k]:data[k]=supplied[k]
    return data

def with_chapters(description,chapters):
    # Retain the owner's text; append complete timestamp lines within the API byte limit.
    if not chapters.strip():return description
    if "\nChapters:\n" in description:return description
    result=description+"\n\nChapters:"
    for line in chapters.strip().splitlines():
        line=line.replace("<","").replace(">","").strip()
        if not line:continue
        if len((result+"\n"+line).encode("utf-8"))>5000:break
        result+="\n"+line
    return result if result!=description+"\n\nChapters:" else description

def existing_chapters(description):
    # Preserve only timestamp entries, never unrelated text following a chapter list.
    return "\n".join(l for l in description.splitlines() if re.match(r"^(?:\d+:)?\d{1,2}:\d{2}\s+\S",l))
