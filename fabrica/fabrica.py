# -*- coding: utf-8 -*-
r"""
FÁBRICA DE NOTICIAS (versión BOT, corre en GitHub Actions o en cualquier PC)

  python fabrica/fabrica.py noticias/<id>/guion.json          → salida/<id>/<id>.mp4        (largo 1920x1080, +5 min)
  python fabrica/fabrica.py noticias/<id>/guion-short.json    → salida/<id>/<id>-short.mp4  (Short 1080x1920, <60 s)

Gratis: voz edge-tts Álvaro (-8 %), clips de Pexels (API gratis, variable PEXELS_API_KEY),
música Kevin MacLeod (CC BY) según el ambiente, render con Remotion.

Clips en el guion: un enlace "https://videos.pexels.com/video-files/..." o una búsqueda "pexels:hippo zoo"
(el bot elige solo un vídeo horizontal en HD que no se haya usado ya en esa noticia).
Formato completo del guion: ver RECETA-GUION.md.
"""
import glob
import hashlib
import json
import os
import random
import re
import shutil
import subprocess
import sys
import time
import urllib.parse
import urllib.request

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REMOTION = os.path.join(RAIZ, "remotion")
VOZ = "es-ES-AlvaroNeural"
RATE = "-8%"
NPX = "npx.cmd" if os.name == "nt" else "npx"

AMBIENTES = {  # ambiente → canción (remotion/public/musica/<nombre>.mp3)
    "tension": "tension--interloper",
    "triste": "triste--heavy-heart",
    "misterio": "misterio--hidden-past",
    "curiosidad": "curiosidad--investigations",
    "epica": "epica--rising-tide",
    "aventura": "epica--call-to-adventure",
    "guerra": "guerra--impending-boom",
    "drama": "triste--decline",
    "reflexion": "reflexion--rumination",
    "noche": "noche--midnight-tale",
    "humor": "gracia--sneaky-snitch",
    "industrial": "industrial--americana",
}

# (10/12) Haniel: «los Shorts sale la misma música de fondo y muy alta». Casi todos empiezan en «misterio» y esa
# canción (Hidden Past) es de las más fuertes: suena ~13 dB más que las otras. Arreglo:
#  1) cada ambiente tiene varias canciones parecidas y cada Short coge la siguiente por turno (sin repetir seguidas);
#  2) cada canción lleva su propio volumen para que todas suenen igual de bajo (~30 dB por debajo de la voz).
FAMILIAS = {
    "misterio": ["misterio--hidden-past", "noche--midnight-tale", "curiosidad--investigations", "antigua--teller-of-the-tales"],
    "curiosidad": ["curiosidad--investigations", "gracia--sneaky-snitch", "antigua--teller-of-the-tales", "misterio--hidden-past"],
    "tension": ["tension--interloper", "guerra--impending-boom", "noche--midnight-tale"],
    "noche": ["noche--midnight-tale", "misterio--hidden-past", "tension--interloper"],
    "reflexion": ["reflexion--rumination", "triste--decline", "triste--heavy-heart"],
    "triste": ["triste--heavy-heart", "triste--decline", "reflexion--rumination"],
    "drama": ["triste--decline", "triste--heavy-heart", "reflexion--rumination"],
    "epica": ["epica--rising-tide", "epica--call-to-adventure", "guerra--undaunted"],
    "aventura": ["epica--call-to-adventure", "epica--rising-tide", "guerra--undaunted"],
    "guerra": ["guerra--impending-boom", "guerra--crusade-heavy-industry", "guerra--undaunted"],
    "humor": ["gracia--sneaky-snitch", "gracia--mischief-maker"],
}
# Volumen medio de cada mp3 (dB, medido el 10/12 con ffmpeg). Canción nueva sin medir → volumen de siempre (0.05).
NIVEL_DB = {
    "barroco--procession-of-the-king": -31.8, "triste--decline": -31.2, "reflexion--rumination": -30.6,
    "guerra--impending-boom": -28.3, "triste--heavy-heart": -28.0, "medieval--lord-of-the-land": -27.9,
    "antigua--teller-of-the-tales": -27.1, "epica--rising-tide": -27.0, "industrial--americana": -26.6,
    "curiosidad--investigations": -24.8, "tension--interloper": -23.8, "noche--midnight-tale": -22.6,
    "gracia--sneaky-snitch": -22.2, "guerra--undaunted": -21.5, "guerra--crusade-heavy-industry": -20.8,
    "epica--call-to-adventure": -20.8, "gracia--mischief-maker": -16.0, "misterio--hidden-past": -15.0,
    "medieval--village-consort": -13.2,
}
NIVEL_MUSICA = -52  # dB a los que queda la música en el vídeo (la voz va a unos -21 dB)


def volumen_musica(ruta):
    nombre = os.path.basename(ruta).replace(".mp3", "")
    med = NIVEL_DB.get(nombre)
    return 0.05 if med is None else round(min(0.12, 10 ** ((NIVEL_MUSICA - med) / 20)), 4)


def turno_de(guion_path, short):
    """Puesto de esta noticia entre todas (por orden de fecha) → cada Short coge la siguiente canción de la familia."""
    carpeta = os.path.dirname(os.path.dirname(guion_path))
    lista = sorted(os.path.basename(os.path.dirname(p)) for p in
                   glob.glob(os.path.join(carpeta, "*", "guion-short.json" if short else "guion.json")))
    nid = os.path.basename(os.path.dirname(guion_path))
    return lista.index(nid) if nid in lista else len(lista)


def elegir_cancion(ambiente, turno, evitar=None):
    fam = FAMILIAS.get(ambiente)
    if not fam:
        return ambiente
    for k in range(len(fam)):
        c = fam[(turno + k) % len(fam)]
        if c != evitar:
            return c
    return fam[0]


def log(*a):
    print(*a, flush=True)


def ffprobe():
    for p in glob.glob(os.path.join(REMOTION, "node_modules", "@remotion", "compositor-*", "ffprobe*")):
        if not p.endswith((".d.ts", ".js")):
            return p
    return shutil.which("ffprobe") or "ffprobe"


FFPROBE = None


def duracion(ruta):
    global FFPROBE
    FFPROBE = FFPROBE or ffprobe()
    out = subprocess.run([FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", ruta],
                         capture_output=True, text=True)
    return float(out.stdout.strip())


def _voz_api(texto, destino):
    """Voz Álvaro con edge-tts guardando también CUÁNDO suena cada palabra (para los subtítulos)."""
    import asyncio
    import edge_tts

    async def run():
        com = edge_tts.Communicate(texto, VOZ, rate=RATE, boundary="WordBoundary")
        palabras = []
        with open(destino, "wb") as f:
            async for c in com.stream():
                if c["type"] == "audio":
                    f.write(c["data"])
                elif c["type"] == "WordBoundary":
                    palabras.append({"t": round(c["offset"] / 1e7, 3), "d": round(c["duration"] / 1e7, 3), "w": c["text"]})
        return palabras

    return asyncio.run(run())


def hacer_voz(texto, destino, intentos=8):
    marca = destino + ".txt"
    pal = destino + ".palabras.json"
    if os.path.exists(destino) and os.path.exists(pal) and os.path.exists(marca) and open(marca, encoding="utf-8").read() == texto:
        return
    with open(marca, "w", encoding="utf-8") as f:
        f.write(texto)
    for i in range(1, intentos + 1):
        try:
            palabras = _voz_api(texto, destino)
            if os.path.getsize(destino) > 2000:
                json.dump(palabras, open(pal, "w", encoding="utf-8"), ensure_ascii=False)
                return
        except Exception as e:  # noqa: BLE001
            log(f"   voz cortada (intento {i}), reintento…", str(e)[-200:])
        time.sleep(2 * i)
    raise SystemExit(f"No se pudo generar la voz: {destino}")


def palabras_de(mp3):
    try:
        return json.load(open(mp3 + ".palabras.json", encoding="utf-8"))
    except (OSError, ValueError):
        return []


def bajar(url, destino, ua="Mozilla/5.0"):
    req = urllib.request.Request(url, headers={"User-Agent": ua})
    for i in range(4):
        try:
            with urllib.request.urlopen(req, timeout=180) as r, open(destino + ".part", "wb") as f:
                shutil.copyfileobj(r, f)
            os.replace(destino + ".part", destino)
            return
        except Exception as e:  # noqa
            log("   fallo al bajar, reintento:", e)
            time.sleep(3)
    raise SystemExit("No se pudo bajar " + url)


def buscar_pexels(consulta, usados, vertical=False):
    clave = os.environ.get("PEXELS_API_KEY")
    if not clave:
        raise SystemExit("Falta PEXELS_API_KEY para buscar clips: " + consulta)
    q = urllib.parse.urlencode({"query": consulta, "per_page": 15, "orientation": "landscape", "size": "medium"})
    req = urllib.request.Request("https://api.pexels.com/videos/search?" + q,
                                 headers={"Authorization": clave, "User-Agent": "fabrica-noticias"})
    datos = json.load(urllib.request.urlopen(req, timeout=60))
    candidatos = []
    for v in datos.get("videos", []):
        if v["id"] in usados or v.get("duration", 0) < 5:
            continue
        files = [f for f in v["video_files"] if f.get("width") and f["width"] >= f.get("height", 0)]
        files.sort(key=lambda f: abs(f["width"] - 1280))  # 1280x720: ligero y suficiente bajo el oscurecido
        if files:
            candidatos.append((v["id"], files[0]["link"]))
    if not candidatos:
        raise SystemExit("Pexels no devolvió clips para: " + consulta)
    vid, link = random.choice(candidatos[:2])  # Pexels ya ordena por parecido: de los 2 primeros
    usados.add(vid)
    return link


def buscar_pixabay(consulta, usados):
    """Pixabay ordena por popularidad, no por parecido: se piden 50 y se elige el que más palabras
    de la búsqueda tiene en sus etiquetas. Si no hay nada, se quita la última palabra y se repite."""
    clave = os.environ.get("PIXABAY_API_KEY")
    if not clave:
        raise SystemExit("Falta PIXABAY_API_KEY para buscar clips: " + consulta)
    palabras = consulta.split()
    while palabras:
        q = urllib.parse.urlencode({"key": clave, "q": " ".join(palabras), "per_page": 50, "safesearch": "true"})
        req = urllib.request.Request("https://pixabay.com/api/videos/?" + q, headers={"User-Agent": "fabrica-noticias"})
        datos = json.load(urllib.request.urlopen(req, timeout=60))
        candidatos = []
        buscadas = [w.lower() for w in consulta.split() if len(w) > 2]
        for pos, v in enumerate(datos.get("hits", [])):
            if ("pb", v["id"]) in usados or v.get("duration", 0) < 5:
                continue
            tam = [t for t in ("medium", "large", "small") if v["videos"].get(t, {}).get("url")]
            tam = [t for t in tam if v["videos"][t]["width"] >= v["videos"][t]["height"]]
            if not tam:
                continue
            etiquetas = (v.get("tags") or "").lower()
            puntos = sum(1 for w in buscadas if w in etiquetas)
            candidatos.append((-puntos, pos, v["id"], v["videos"][tam[0]]["url"]))
        if candidatos:
            candidatos.sort()
            mejores = [c for c in candidatos if c[0] == candidatos[0][0]][:2]  # entre los que más se parecen
            _, _, vid, link = random.choice(mejores)
            usados.add(("pb", vid))
            return link
        if len(palabras) <= 2:
            break
        palabras = palabras[:-1]
    raise SystemExit("Pixabay no devolvió clips para: " + consulta)


def buscar_clip(consulta, usados):
    """Busca en Pexels y, si no hay clave o resultados, en Pixabay (los dos gratis)."""
    errores = []
    for nombre, fn, var in (("Pexels", buscar_pexels, "PEXELS_API_KEY"), ("Pixabay", buscar_pixabay, "PIXABAY_API_KEY")):
        if not os.environ.get(var):
            continue
        try:
            link = fn(consulta, usados)
            log(f"   clip {nombre}:", link[:90])
            return link
        except SystemExit as e:
            errores.append(str(e))
    raise SystemExit("Sin clips para '" + consulta + "': " + " | ".join(errores or ["no hay claves de Pexels ni Pixabay"]))


UA_WIKI = "fabrica-noticias/1.0 (bot de noticias para YouTube; uso no comercial de la API)"
CREDITOS_FOTOS = []  # se escriben en la descripción (licencias CC BY / CC BY-SA lo exigen)
LICENCIAS_OK = ("cc0", "public domain", "dominio público", "pd", "cc by")  # sin NC ni ND


def buscar_wikimedia(consulta, usados):
    """Foto real de Wikimedia Commons (la galería de Wikipedia). Gratis y sin clave."""
    q = urllib.parse.urlencode({
        "action": "query", "format": "json", "generator": "search", "gsrnamespace": 6, "gsrlimit": 15,
        "gsrsearch": f"{consulta} filetype:bitmap", "prop": "imageinfo",
        "iiprop": "url|size|extmetadata", "iiurlwidth": 1920,
    })
    req = urllib.request.Request("https://commons.wikimedia.org/w/api.php?" + q, headers={"User-Agent": UA_WIKI})
    datos = json.load(urllib.request.urlopen(req, timeout=60))
    paginas = sorted(datos.get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 99))
    for p in paginas:
        info = (p.get("imageinfo") or [{}])[0]
        meta = info.get("extmetadata", {})
        lic = meta.get("LicenseShortName", {}).get("value", "")
        l = lic.lower()
        if p["pageid"] in usados or not any(x in l for x in LICENCIAS_OK) or "nc" in l.split("-") or "nd" in l.split("-"):
            continue
        if info.get("width", 0) < 1000 or info.get("width", 0) < info.get("height", 1):  # horizontal y grande
            continue
        autor = re.sub(r"<[^>]+>", "", meta.get("Artist", {}).get("value", "Desconocido")).strip()[:80]
        usados.add(p["pageid"])
        CREDITOS_FOTOS.append(f"{p['title'].replace('File:', '')} — {autor} — {lic} — {info.get('descriptionurl', '')}")
        log("   foto Wikimedia:", p["title"], "|", lic)
        return info.get("thumburl") or info["url"]
    raise SystemExit("Wikimedia no devolvió fotos libres para: " + consulta)


def traer_clip(origen, carpeta, usados):
    if origen.startswith("wiki:"):
        url = buscar_wikimedia(origen[5:].strip(), usados)
        ext = os.path.splitext(urllib.parse.urlparse(url).path)[1].lower()
        ext = ext if ext in (".jpg", ".jpeg", ".png", ".webp") else ".jpg"
        destino = os.path.join(carpeta, hashlib.md5(url.encode()).hexdigest()[:10] + ext)
        if not os.path.exists(destino):
            bajar(url, destino, UA_WIKI)
        return destino
    for pref in ("pexels:", "pixabay:", "buscar:"):
        if origen.startswith(pref):
            origen = buscar_clip(origen[len(pref):].strip(), usados)
            break
    if origen.startswith("http"):
        destino = os.path.join(carpeta, hashlib.md5(origen.encode()).hexdigest()[:10] + ".mp4")
        if not os.path.exists(destino):
            bajar(origen, destino)
        return destino
    ruta = origen if os.path.isabs(origen) else os.path.join(RAIZ, origen)
    destino = os.path.join(carpeta, os.path.basename(ruta))
    shutil.copy(ruta, destino)
    return destino


def preparar_musica(nombre, usadas):
    nombre = AMBIENTES.get(nombre, nombre).replace(".mp3", "")
    if not os.path.exists(os.path.join(REMOTION, "public", "musica", nombre + ".mp3")):
        raise SystemExit(f"No existe la música '{nombre}'. Ambientes: {', '.join(AMBIENTES)}")
    titulo = nombre.split("--", 1)[1].replace("-", " ").title()
    if titulo not in usadas:
        usadas.append(titulo)
    return f"musica/{nombre}.mp3"


def credito_musica(usadas):
    return "\n".join(f"Música: {t} Kevin MacLeod (incompetech.com)\n"
                     "Licensed under Creative Commons: By Attribution 4.0 License\n"
                     "http://creativecommons.org/licenses/by/4.0/" for t in usadas)


PALABRAS_DINERO = ("bitcoin", "cripto", "criptomoneda", "ethereum", "bolsa de valores", "acciones de", "en bolsa", "wall street",
                   "nasdaq", "inversión", "invertir", "inversores", " ipo", "trading", "binance", "s&p 500")


def es_financiero(g):
    """Vídeos de dinero/cripto/bolsa → aviso de 'no es asesoría financiera'. Se fuerza con "aviso_financiero": true/false."""
    if "aviso_financiero" in g:
        return bool(g["aviso_financiero"])
    txt = " ".join([g.get("titulo", ""), g.get("descripcion", ""), " ".join(g.get("etiquetas", []))]).lower()
    return any(p in txt for p in PALABRAS_DINERO)


def main():
    guion_path = os.path.abspath(sys.argv[1])
    g = json.load(open(guion_path, encoding="utf-8"))
    nid = g["id"]
    short = g.get("formato") == "short"
    suf = "-short" if short else ""
    pub_rel = f"fabrica/{nid}{suf}"
    pub = os.path.join(REMOTION, "public", "fabrica", nid + suf)
    salida_dir = os.path.join(RAIZ, "salida", nid)
    os.makedirs(pub, exist_ok=True)
    os.makedirs(salida_dir, exist_ok=True)
    t0 = time.time()

    usadas, usados = [], set()
    # REGLA de Haniel: siempre muchos más vídeos que fotos → máximo 1 foto (wiki:) por cada 6 clips.
    todos = [c for e in g["escenas"] for c in e.get("clips", [])]
    # (el "@frase" de un clip no cuenta para nada aquí; solo dice cuándo entra)
    max_fotos = max(1, len(todos) // 6)
    vistas = 0
    for e in g["escenas"]:
        nuevos = []
        for c in e.get("clips", []):
            if c.startswith("wiki:"):
                vistas += 1
                if vistas > max_fotos:
                    log(f"   demasiadas fotos: '{c}' se cambia por vídeo")
                    c = "buscar:" + c[5:]
            nuevos.append(c)
        e["clips"] = nuevos
    # TONO SOBRIO (tragedias, víctimas, muertes): sin golpes, flashes, temblores ni sonidos de impacto.
    if g.get("tono") == "sobrio":
        for e in g["escenas"]:
            e["efecto"] = "suave"
            e["sonido"] = "ninguno"
    turno = turno_de(guion_path, short)
    musica = preparar_musica(elegir_cancion(g.get("musica", "tension"), turno), usadas)
    sonando, ambiente = musica, g.get("musica", "tension")
    escenas, rutas_por_escena = [], []
    for i, e in enumerate(g["escenas"], 1):
        log(f"Escena {i}/{len(g['escenas'])}")
        mp3 = os.path.join(pub, f"v{i}.mp3")
        hacer_voz(e["voz"], mp3)
        clips, rutas = [], []
        for c in e.get("clips", []):
            # "buscar:tarjeta grafica @tarjetas para videojuegos" → el clip entra cuando la voz dice esas palabras
            c, _, en = c.partition("@")
            ruta = traer_clip(c.strip(), pub, usados)
            rutas.append(ruta)
            foto = ruta.lower().endswith((".jpg", ".jpeg", ".png", ".webp"))
            info = {"src": f"{pub_rel}/{os.path.basename(ruta)}", "dur": 999 if foto else round(duracion(ruta), 2)}
            if en.strip():
                info["en"] = en.strip()
            clips.append(info)
        sal = {k: v for k, v in e.items() if k not in ("voz", "clips", "musica")}
        if e.get("musica"):
            # la misma canción que ya suena no se repite; si el ambiente cambia, otra de su familia
            if e["musica"] == ambiente:
                pass  # mismo ambiente que ya suena → sigue la misma canción
            else:
                ambiente = e["musica"]
                nueva = preparar_musica(elegir_cancion(e["musica"], turno + i, evitar=os.path.basename(sonando).replace(".mp3", "")), usadas)
                if nueva != sonando:
                    sal["musica"] = sonando = nueva
        sal.update({"voz": f"{pub_rel}/v{i}.mp3", "dur": round(duracion(mp3), 3), "clips": clips, "palabras": palabras_de(mp3)})
        escenas.append(sal)
        rutas_por_escena.append(rutas)

    props = {"cinta": g.get("cinta", ""), "rotulos": g.get("rotulos", []), "musica": musica, "volumenMusica": 0.05,
             "volumenes": {m: volumen_musica(m) for m in {musica, *[e["musica"] for e in escenas if e.get("musica")]}},
             "escenas": escenas}
    log("Música:", ", ".join(f"{os.path.basename(m)} ({v})" for m, v in props["volumenes"].items()))
    props_path = os.path.join(salida_dir, f"props{suf}.json")
    json.dump(props, open(props_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    total = sum(e["dur"] + 0.3 for e in escenas) + 0.5
    log(f"Voces y clips listos ({time.time() - t0:.0f} s). Duración: {total:.0f} s. Renderizando…")
    if short and total > 59:
        log(f"OJO: el Short dura {total:.0f} s (mejor < 60 s).")

    salida = os.path.join(salida_dir, f"{nid}{suf}.mp4")
    cmd = [NPX, "remotion", "render", "NoticiaRapidaShort" if short else "NoticiaRapida", salida,
           f"--props={props_path}", "--log=error"]
    if os.environ.get("CONCURRENCIA"):
        cmd.append(f"--concurrency={os.environ['CONCURRENCIA']}")
    if subprocess.run(cmd, cwd=REMOTION).returncode != 0:
        raise SystemExit("Falló el render")

    # Miniatura propia (solo el vídeo largo; en los Shorts YouTube usa un fotograma)
    if not short:
        try:
            import miniatura
            miniatura.desde_guion(g, pub, rutas_por_escena, os.path.join(salida_dir, f"{nid}-miniatura.jpg"), REMOTION)
            log("Miniatura lista.")
        except Exception as e:  # noqa: BLE001
            log("OJO: no se pudo hacer la miniatura:", e)

    descripcion = g.get("descripcion", "").strip()
    if es_financiero(g):
        descripcion += "\n\n⚠️ Vídeo informativo: no es asesoría financiera ni recomendación de inversión."
    if g.get("fuentes"):
        descripcion += "\n\nFuentes:\n" + "\n".join(g["fuentes"])
    descripcion += "\n\nImágenes: clips de Pexels/Pixabay (licencia libre)."
    if CREDITOS_FOTOS:
        descripcion += "\nFotos de Wikimedia Commons:\n" + "\n".join(CREDITOS_FOTOS)
    descripcion += "\n" + credito_musica(usadas)
    meta = {
        "archivo": salida,
        "titulo": (g.get("titulo", nid) + (" #shorts" if short else ""))[:100],
        "descripcion": descripcion[:4900],
        "etiquetas": g.get("etiquetas", []),
        "short": short,
        "duracion": round(total),
    }
    json.dump(meta, open(os.path.join(salida_dir, f"meta{suf}.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    with open(os.path.join(salida_dir, f"{nid}{suf}-youtube.txt"), "w", encoding="utf-8") as f:
        f.write(f"TÍTULO:\n{meta['titulo']}\n\nDESCRIPCIÓN:\n{descripcion}\n\nETIQUETAS:\n{', '.join(meta['etiquetas'])}\n")
    log(f"LISTO en {time.time() - t0:.0f} s → {salida}")


if __name__ == "__main__":
    main()
