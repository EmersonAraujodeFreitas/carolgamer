"""Busca os dados da cidade atual (Discord) e os vídeos da Carol relacionados a ela.

Roda no GitHub Actions (.github/workflows/cidade.yml). Lê content/site.js, que o
painel administrativo edita, e grava content/city-data.js, que a página Cidade lê.
Só usa a biblioteca padrão do Python.
"""
import json, os, re, sys, unicodedata, urllib.parse, urllib.request
from datetime import datetime, timezone
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE_JS = os.path.join(ROOT, "content", "site.js")
OUT_JS = os.path.join(ROOT, "content", "city-data.js")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
notes = []


def load_js(path, name):
    with open(path, encoding="utf-8") as f:
        t = f.read().strip()
    t = re.sub(r"^window\.%s\s*=\s*" % name, "", t)
    return json.loads(re.sub(r";\s*$", "", t))


def get(url, headers=None, data=None, timeout=25):
    h = {"User-Agent": UA, "Accept-Language": "pt-BR,pt;q=0.9", "Cookie": "CONSENT=YES+cb; SOCS=CAI"}
    h.update(headers or {})
    req = urllib.request.Request(url, headers=h, data=data)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", "replace")


def norm(s):
    s = unicodedata.normalize("NFKD", str(s or "")).encode("ascii", "ignore").decode()
    return re.sub(r"\s+", " ", s.lower())


def matcher(words):
    ws = [norm(w).strip() for w in words if w and len(norm(w).strip()) >= 3]
    return lambda text: any(w in norm(text) for w in ws)


# ---------------- Discord ----------------
def discord_guild(invite):
    m = re.search(r"(?:discord\.gg|discord(?:app)?\.com/invite)/([\w-]+)", invite or "")
    if not m:
        return None
    try:
        j = json.loads(get(f"https://discord.com/api/v10/invites/{m.group(1)}?with_counts=true", {"Accept": "application/json"}))
    except Exception as e:
        notes.append(f"Não foi possível ler o convite do Discord ({e}). Confira se o link não expirou.")
        return None
    g = j.get("guild") or {}
    gid = g.get("id")
    cdn = "https://cdn.discordapp.com"
    return {
        "name": g.get("name"),
        "description": g.get("description") or "",
        "icon": f"{cdn}/icons/{gid}/{g['icon']}.{'gif' if g['icon'].startswith('a_') else 'png'}?size=256" if g.get("icon") else "",
        "banner": f"{cdn}/banners/{gid}/{g['banner']}.png?size=1280" if g.get("banner") else "",
        "splash": f"{cdn}/splashes/{gid}/{g['splash']}.jpg?size=1280" if g.get("splash") else "",
        "online": j.get("approximate_presence_count"),
        "members": j.get("approximate_member_count"),
    }


# ---------------- YouTube ----------------
def yt_initial_data(html):
    m = re.search(r"var ytInitialData\s*=\s*(\{.*?\});\s*</script>", html, re.S) or re.search(r'window\["ytInitialData"\]\s*=\s*(\{.*?\});', html, re.S)
    return json.loads(m.group(1)) if m else {}


def walk(o, key):
    if isinstance(o, dict):
        for k, v in o.items():
            if k == key:
                yield v
            yield from walk(v, key)
    elif isinstance(o, list):
        for v in o:
            yield from walk(v, key)


def txt(o):
    if not o:
        return ""
    if "simpleText" in o:
        return o["simpleText"]
    return "".join(r.get("text", "") for r in o.get("runs", []))


def youtube_videos(channel_url, match, words):
    out = {}
    seen = set()
    if not channel_url:
        return out
    base = channel_url.rstrip("/")
    base = re.sub(r"/(videos|shorts|streams|featured)$", "", base)
    try:
        page = get(base)
    except Exception as e:
        notes.append(f"YouTube: não consegui abrir o canal ({e}).")
        return out
    m = re.search(r'"externalId":"(UC[\w-]{22})"', page) or re.search(r'channel/(UC[\w-]{22})', page)
    if m:
        try:
            rss = get(f"https://www.youtube.com/feeds/videos.xml?channel_id={m.group(1)}")
            ns = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015", "media": "http://search.yahoo.com/mrss/"}
            for e in ET.fromstring(rss).findall("a:entry", ns):
                vid = e.findtext("yt:videoId", "", ns)
                seen.add(vid)
                title = e.findtext("a:title", "", ns)
                desc = e.findtext("media:group/media:description", "", ns)
                if match(title + " " + desc):
                    out[vid] = {"platform": "youtube", "id": vid, "url": f"https://www.youtube.com/watch?v={vid}", "title": title,
                                "thumb": f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg", "date": e.findtext("a:published", "", ns)}
        except Exception as e:
            notes.append(f"YouTube: falha ao ler os vídeos recentes ({e}).")
    # busca dentro do canal (pega vídeos mais antigos também)
    for w in [x for x in words if x][:4]:
        try:
            data = yt_initial_data(get(base + "/search?query=" + urllib.parse.quote(w)))
        except Exception:
            continue
        for key in ("videoRenderer", "gridVideoRenderer"):
            for r in walk(data, key):
                vid = r.get("videoId")
                if vid:
                    seen.add(vid)
                title = txt(r.get("title"))
                snip = txt(r.get("descriptionSnippet")) + " " + " ".join(txt(s.get("snippetText")) for s in r.get("detailedMetadataSnippets", []) if isinstance(s, dict))
                if vid and vid not in out and match(title + " " + snip):
                    out[vid] = {"platform": "youtube", "id": vid, "url": f"https://www.youtube.com/watch?v={vid}", "title": title,
                                "thumb": f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg", "date": ""}
    notes.append(f"YouTube: {len(seen)} vídeo(s) do canal analisados, {len(out)} com o nome da cidade.")
    return out


# ---------------- Twitch (opcional, precisa de credenciais) ----------------
def twitch_videos(login, match):
    cid, sec = os.environ.get("TWITCH_CLIENT_ID"), os.environ.get("TWITCH_CLIENT_SECRET")
    if not login:
        return {}
    if not (cid and sec):
        notes.append("Twitch: busca automática desligada. Para ligar, cadastre TWITCH_CLIENT_ID e TWITCH_CLIENT_SECRET nos segredos do repositório.")
        return {}
    out = {}
    try:
        tok = json.loads(get("https://id.twitch.tv/oauth2/token", data=urllib.parse.urlencode({"client_id": cid, "client_secret": sec, "grant_type": "client_credentials"}).encode()))["access_token"]
        H = {"Client-Id": cid, "Authorization": "Bearer " + tok}
        uid = json.loads(get("https://api.twitch.tv/helix/users?login=" + urllib.parse.quote(login), H))["data"][0]["id"]
        for v in json.loads(get(f"https://api.twitch.tv/helix/videos?user_id={uid}&first=100", H))["data"]:
            if match(v["title"] + " " + v.get("description", "")):
                out[v["id"]] = {"platform": "twitch", "id": v["id"], "url": v["url"], "title": v["title"],
                                "thumb": v.get("thumbnail_url", "").replace("%{width}", "640").replace("%{height}", "360"), "date": v.get("created_at", "")}
        for c in json.loads(get(f"https://api.twitch.tv/helix/clips?broadcaster_id={uid}&first=100", H))["data"]:
            if match(c["title"]):
                out[c["id"]] = {"platform": "twitch", "id": c["id"], "clip": c["id"], "url": c["url"], "title": c["title"],
                                "thumb": c.get("thumbnail_url", ""), "date": c.get("created_at", "")}
    except Exception as e:
        notes.append(f"Twitch: falha na busca ({e}).")
    return out


# ---------------- links colados à mão: completa título e capa ----------------
def enrich_manual(items):
    out = {}
    for it in items or []:
        u = (it or {}).get("url", "").strip()
        m = re.search(r"tiktok\.com/@[^/]+/video/(\d+)", u)
        if m:
            try:
                j = json.loads(get("https://www.tiktok.com/oembed?url=" + urllib.parse.quote(u, safe="")))
                out[m.group(1)] = {"platform": "tiktok", "id": m.group(1), "url": u, "title": j.get("title") or "Vídeo no TikTok",
                                   "thumb": j.get("thumbnail_url", ""), "date": "", "vertical": True}
            except Exception:
                pass
            continue
        m = re.search(r"(?:youtube\.com/(?:watch\?v=|shorts/|live/)|youtu\.be/)([\w-]{11})", u)
        if m:
            try:
                j = json.loads(get("https://www.youtube.com/oembed?format=json&url=" + urllib.parse.quote(u, safe="")))
                out[m.group(1)] = {"platform": "youtube", "id": m.group(1), "url": u, "title": j.get("title", ""),
                                   "thumb": f"https://i.ytimg.com/vi/{m.group(1)}/hqdefault.jpg", "date": ""}
            except Exception:
                pass
    return out


def main():
    site = load_js(SITE_JS, "SITE")
    city = site.get("city") or {}
    name = (city.get("name") or "").strip()
    data = {"updated": None, "city": name, "guild": None, "videos": [], "notes": []}
    if city.get("active") and name:
        words = [name] + list(city.get("keywords") or [])
        # variações do nome: "Vila Maria Roleplay" também procura "Vila Maria"
        base = re.sub(r"\s*\b(role ?play|rp|city|cidade|oficial|server|servidor)\b\.?\s*$", "", name, flags=re.I).strip()
        if base and base.lower() != name.lower() and len(base) >= 4:
            words.append(base)
        match = matcher(words)
        data["guild"] = discord_guild(city.get("discord"))
        vids = {}
        vids.update(youtube_videos((site.get("links") or {}).get("youtube"), match, words))
        vids.update(twitch_videos((site.get("live") or {}).get("twitch"), match))
        vids.update(enrich_manual(city.get("manual")))
        data["videos"] = sorted(vids.values(), key=lambda v: v.get("date") or "", reverse=True)[:60]
        if not data["videos"]:
            notes.append("Nenhum vídeo com o nome da cidade foi encontrado ainda.")
    data["notes"] = notes
    # só regrava se algo mudou (evita publicar o site à toa)
    try:
        old = load_js(OUT_JS, "CITY_DATA")
        if {k: v for k, v in old.items() if k != "updated"} == {k: v for k, v in data.items() if k != "updated"}:
            print("Nada mudou.")
            return
    except Exception:
        pass
    data["updated"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("window.CITY_DATA=" + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")
    print(f"Cidade: {name or '-'} | vídeos: {len(data['videos'])} | avisos: {len(notes)}")


if __name__ == "__main__":
    sys.exit(main())
