#!/usr/bin/env python3
"""Gera o app de conteúdo de uma cliente a partir de apps/modelo-conteudo.
Uso: python3 ferramentas/gerar_app.py <pasta-destino> '<json da CFG>'
Ex.: ver a CFG no começo de apps/modelo-conteudo/index.html
"""
import sys, json, re, shutil, os
raiz = os.path.join(os.path.dirname(__file__), "..", "apps")
modelo = os.path.join(raiz, "modelo-conteudo")
destino = os.path.join(raiz, sys.argv[1])
cfg = json.loads(sys.argv[2])
os.makedirs(destino, exist_ok=True)
html = open(os.path.join(modelo, "index.html"), encoding="utf-8").read()
html = re.sub(r"/\*CFG_INICIO\*/.*?/\*CFG_FIM\*/", lambda m: "/*CFG_INICIO*/\nvar CFG=" + json.dumps(cfg, ensure_ascii=False) + ";\n/*CFG_FIM*/", html, flags=re.S)
curto = cfg.get("curto") or cfg["nome"].split()[0] + " " + cfg["nome"].split()[1]
html = html.replace("{{TITULO}}", cfg["titulo"]).replace("{{BG}}", cfg["cores"]["bg"]).replace("{{CURTO}}", curto)
open(os.path.join(destino, "index.html"), "w", encoding="utf-8").write(html)
man = {"name": cfg["titulo"], "short_name": curto, "start_url": "./", "display": "standalone", "background_color": cfg["cores"]["bg"], "theme_color": cfg["cores"]["bg"], "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png"}, {"src": "icon-512.png", "sizes": "512x512", "type": "image/png"}]}
open(os.path.join(destino, "manifest.webmanifest"), "w", encoding="utf-8").write(json.dumps(man, ensure_ascii=False))
try:
    from PIL import Image, ImageDraw, ImageFont
    import glob
    inicial = (cfg.get("inicial") or cfg["nome"].split()[-1][0]).upper()
    for n in (180, 192, 512):
        im = Image.new("RGB", (n, n), cfg["cores"]["peach"]); d = ImageDraw.Draw(im)
        d.ellipse([n*.12, n*.12, n*.88, n*.88], fill=cfg["cores"]["bg"])
        f = None
        for p in glob.glob("/usr/share/fonts/**/*Italic*.ttf", recursive=True):
            try: f = ImageFont.truetype(p, int(n*.5)); break
            except Exception: pass
        d.text((n/2, n/2), inicial, fill=cfg["cores"]["brown"], font=f or ImageFont.load_default(), anchor="mm")
        im.save(os.path.join(destino, "icon-%d.png" % n))
except ImportError:
    pass
print("ok", destino)
