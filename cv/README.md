# CV Sources

This folder holds the CVs and service sheets used by the site. Each PDF is generated from the `.txt`
file with the same name. Only the current versions are kept here; older ones are in the Git history.

## Layout & naming

```
cv/
├── README.md                           ← which file to use and how to build it
├── build-pdf.ts                        ← Bun .txt → .pdf generator and verifier
├── build-pdf.py                        ← independent Python reference oracle
├── Fadhlillah-CV-1-Page-EN.txt / .pdf  ← 1-page CV, English
├── Fadhlillah-CV-1-Page-ID.txt / .pdf  ← 1-page CV, Indonesian
├── Fadhlillah-CV-Full-EN.txt / .pdf    ← full CV, 2 pages
├── Fadhlillah-Services-EN.txt / .pdf   ← service sheet for clients, English
└── Fadhlillah-Services-ID.txt / .pdf   ← service sheet for clients, Indonesian
```

Naming convention: `Fadhlillah-<document>-<LANG>.<ext>`, where the document is `CV-1-Page`, `CV-Full`
or `Services` and the language is `EN` or `ID`. The name says what the file is and never carries a
version number, so public links keep working when a CV is updated. Every `.pdf` sits next to the
same-named `.txt` it is generated from. Both generators choose the layout and the language from the
file name.

## Current — which file do I send?

| File                                                         | Version | Use it for                                   |
|--------------------------------------------------------------|---------|----------------------------------------------|
| [`Fadhlillah-CV-Full-EN.pdf`](Fadhlillah-CV-Full-EN.pdf)     | 8.16    | Full CV, 2 pages                             |
| [`Fadhlillah-CV-1-Page-EN.pdf`](Fadhlillah-CV-1-Page-EN.pdf) | 1.21    | 1-page CV for job applications (English)     |
| [`Fadhlillah-CV-1-Page-ID.pdf`](Fadhlillah-CV-1-Page-ID.pdf) | 1.6     | 1-page CV in Indonesian, with the same facts |
| [`Fadhlillah-Services-EN.pdf`](Fadhlillah-Services-EN.pdf)   | 1.12    | Service sheet for clients (English)          |
| [`Fadhlillah-Services-ID.pdf`](Fadhlillah-Services-ID.pdf)   | 1.12    | Service sheet for clients (Indonesian)       |

The `.txt` file is the source for each PDF.

## Generator — [`build-pdf.ts`](build-pdf.ts)

Parses the .txt, typesets it, prints via Chrome headless (native Linux/macOS Chrome or WSL Windows
Chrome, auto-detected), stamps Title/Author/lang metadata, verifies the PDF wording is identical to
the .txt (whitespace-insensitive) and fits `max_pages` (2nd CLI arg, default 1; only the full CV
needs `2`).

The CVs use Times New Roman (Liberation Serif when it is not installed) on A4, at 11 pt for the 1-page
CVs and 8.5 pt for the full CV so that it fits 2 pages. The service sheets use their own Arial profile.

Header block: the first non-blank line is the name, and every line up to the first blank line
belongs to the header. A line carrying a link is the centred contact line; a line without one is
the headline. Inside a header line, `label <target>` renders as a link whose visible text is only
the label (`email <me@gmail.com>` → a `mailto:` link reading "email"); the target is an email
address or a domain path (`github.com/…`, `linkedin.com/in/…`, `wa.me/…`,
`fadhlillah2.github.io/…`). The wording check ignores ` <target>`, and both generators also verify
that every target came out of Chrome as a clickable URI annotation with exactly that href, that
its label is visible in the PDF text, and that no link wrapped across a line (one annotation per
link; a wrapped URL gets one per fragment, and the whitespace-insensitive wording check cannot
see the break that plain-text extraction turns into a dead 404). `bun run check:cv` re-verifies
the committed PDFs the same way and additionally rasterises each one with `pdftoppm`
(poppler-utils; installed by the deploy workflow) to gate every page's ink coverage and the name's
glyph size, which white type or Chrome's shrink-to-fit would otherwise pass silently.

Job headers put the location/date column flush right on the header row's own baseline, in DOM order,
so plain-text extraction still reads `COMPANY` → `LOCATION` → `Title` → `Dates` in that order in
Poppler's `-raw` and `-layout` modes, which keep each pair on one line. Its default mode is
column-aware and emits the right-hand column as its own block, so in EDUCATION `YOGYAKARTA, ID`
lands after the degree line, and the fixed-width skills label column pulls `Also listed` one row
early. No text is lost and `-raw`/`-layout`/`unpdf` are all exact, so the wording check runs on
`unpdf`. CV PDFs use a centred name and contact line, underlined section rules, hanging `●` bullets,
a fixed-width skills label column, and unbroken URLs and hyphenated terms to preserve extraction
order and spelling. A skills label, padding included, may take at most 13 characters before its
` : `; a longer one falls out of the label column. The full CV keeps each company or project group
together, allowing long experience entries to break between project groups. The Bun implementation
uses `unpdf` for text extraction and `pdf-lib` for metadata; install root dependencies first with
`bun install`. The Python implementation is an independent parity oracle and needs `pypdf` for full
PDF generation.

```bash
bun run cv:selftest
bun cv/build-pdf.ts cv/Fadhlillah-CV-1-Page-EN.txt
bun cv/build-pdf.ts cv/Fadhlillah-CV-Full-EN.txt 2
python3 cv/build-pdf.py --selftest  # independent parser oracle; no pypdf needed
```

## Updating a CV

1. Overwrite the `.txt` file, keeping the same name.
2. Regenerate its PDF with `build-pdf.ts`.
3. If the full CV changed, run `bun run chat:worker:build`. The chat on the site answers from it, and
   `.github/workflows/deploy-worker.yml` redeploys the worker on a push to `main`.
4. Raise the version in the Current table above.
5. Run `bun run cv`, which copies the files to `static/cv/`, then `bun run check:cv`.

A change to `build-pdf.ts` or `build-pdf.py` that alters the rendered output regenerates all PDFs in
the same commit.
