#!/usr/bin/env python3
"""Generate data.js for Mandinka Translator v1.
Sources (evidence only, author Solomon / King Solomon Production):
  ~/workspace/custom-skills/mandinka/data/lexicon.csv
  ~/workspace/custom-skills/mandinka/references/phrases-dialogues.md
NFC-normalizes everything, preserves ŋ orthography as found.
"""
import csv, json, re, unicodedata, os

BASE = os.path.expanduser("~/workspace/custom-skills/mandinka")
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data.js")

def nfc(s):
    return unicodedata.normalize("NFC", (s or "").strip())

lex = []
with open(os.path.join(BASE, "data/lexicon.csv"), encoding="utf-8") as f:
    for r in csv.DictReader(f):
        hw, gloss = nfc(r["headword"]), nfc(r["gloss"])
        if hw and gloss:
            lex.append([hw, gloss, nfc(r["pos"]), nfc(r["source"])])

phrases, section = [], ""
with open(os.path.join(BASE, "references/phrases-dialogues.md"), encoding="utf-8") as f:
    for line in f:
        line = line.rstrip("\n")
        if line.startswith("## "):
            section = nfc(re.sub(r"\s*\(\d+\)\s*$", "", line[3:]))
        elif line.startswith("|") and "---" not in line:
            cells = [nfc(c) for c in line.strip().strip("|").split("|")]
            if len(cells) == 3 and cells[0] not in ("Mandinka", "") and cells[1]:
                phrases.append([cells[0], cells[1], cells[2], section])

data = {"lexicon": lex, "phrases": phrases}
with open(OUT, "w", encoding="utf-8") as f:
    f.write("window.MANDINKA_DATA=")
    json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    f.write(";\n")
print(f"lexicon={len(lex)} phrases={len(phrases)} -> {OUT} {os.path.getsize(OUT)} bytes")
