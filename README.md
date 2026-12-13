# Mandinka Translator v1

Offline English–Mandinka dictionary and phrase search. Phone-fit, no account, no data cost after load.

**Author: Solomon / King Solomon Production.** Sources below are evidence and provenance only, never co-authors. Solomon's ear is final on language.

## What it is

- Search English → Mandinka and Mandinka → English.
- Exact, prefix, and contains matching, best results first.
- Every result shows gloss, part of speech or phrase section, and its source.
- Honesty rule built in: no result shows "Not attested in sources. Keep English, ask Solomon ear." The app never invents a translation. Modern words like president, minister, internet stay unattested until Solomon rules on them.
- ŋ orthography preserved as found in sources. Text is NFC-normalized.
- No external requests. Works from `file://`, GitHub Pages, or any static host. Service worker caches everything for offline use when served over http(s).

## Run it

Open `index.html` in a browser. That is all. On a phone, serve the folder once (GitHub Pages or local network), open it, add to home screen; after that it works offline.

Regenerate data after lexicon updates:

```
python3 generate_data.py
```

## Data provenance

Generated 2026-12-13 from the Lifetime of Mandinka Resources skill package:

- `data/lexicon.csv` — 7,349 entries (headword, gloss, part of speech, source). Sources inside: dictionary, base+dictionary, nicol1968, schulz1983, ashrif1965-paired, base. 186 gloss conflicts in the package stay flagged there; nothing overwritten here.
- `references/phrases-dialogues.md` — attested phrases with per-line source tags. Lines quoted as found, spelling variants kept, not silently normalized.

`data.js` is a generated file. Do not hand-edit it; edit the skill package, rerun the generator.

## Roadmap

1. Sentence bank: add the 315 frequency-ranked patterns from the skill package as searchable sentences.
2. Corrections saved as data: Solomon ear rulings and user corrections stored locally, exported as a file that feeds the lexicon and future fine-tuning.
3. TTS voice: Mandinka voice from the Dieu a parlé aligned audio, so results can be heard, not only read.
4. Android wrap: package this same folder as an installable APK for budget phones, offline-first, small download.
5. Document translation: pasted text, TXT, SRT, VTT, EPUB, DOCX, text PDF with review screen and glossary, per the goal description. Model work only on Solomon's go.
