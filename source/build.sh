#!/bin/sh
# Inlines tariffs.js into the page. Outputs:
#   dist/index.html  standalone page to host over HTTPS (GPS + search work there)
#   artifact.html    body-only version for the Claude artifact preview
set -e
cd "$(dirname "$0")"
mkdir -p dist
python3 - <<'PY'
src = open("meter.html").read()
import glob
tar = open("tariffs.js").read() + "".join("\n" + open(f).read() for f in sorted(glob.glob("batches/*.js")))
body = src.replace('<script src="tariffs.js"></script>', "<script>\n" + tar + "\n</script>")
open("artifact.html", "w").write(body)
head = ('<!doctype html>\n<html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
        '<meta name="theme-color" content="#121214"></head><body style="margin:0">\n')
open("dist/index.html", "w").write(head + body + "\n</body></html>\n")
PY
echo built
