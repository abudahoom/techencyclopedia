# The Tech Encyclopedia

One big, searchable page about tech: computer parts, laptops, phones, brands, cables, software, the internet, security, AI, home labs, VoIP, business tech, vintage and gimmicky gadgets, and more.

- **Read it online:** https://abudahoom.github.io/techencyclopedia/
- **PDF version:** [tech-encyclopedia.pdf](tech-encyclopedia.pdf)

**Site features:** search with typo tolerance, 🎲 random entry, ⭐ bookmarks (saved in your browser), ⬇ PDF download, Arabic interface (ع button), dark mode, and offline use: on a phone, choose *Add to Home Screen* to install it like an app.

Photos are hot-linked from Wikimedia Commons, with a credit link under each one.

## FirmIndex · company research

Open [Company research](https://abudahoom.github.io/techencyclopedia/firmindex/), or search company names, tickers, people, and encyclopedia entries from the same top-bar search. The catalog focuses on AI, PC hardware, infrastructure, and technology companies. No login, subscription, model, API key, or backend is required.

- `research/companies.tsv`: editable directory catalog. See `research/DATA.md` for field definitions, sources, and limitations.
- `research/details.json`: source-backed optional profile details, relationships, and metrics.
- `research/pageviews.json`: versioned Wikimedia readership snapshot, not company traffic. Run `python3 scripts/refresh-pageviews.py` to refresh through the last completed month; pass an explicit YYYYMMDD end date to reproduce a window.
- To run locally: `python3 -m http.server 8000`, then open `http://localhost:8000`. No dependencies to install.

The repository's original code is MIT-licensed. Linked media and third-party data retain their own terms (see [data and media notes](research/DATA.md)).

## Research apps

- [FirmIndex](https://abudahoom.github.io/techencyclopedia/firmindex/): standalone company research. An open company profile puts sourced charts first and offers PDF, CSV, or ZIP export.
- [AI Encyclopedia](https://abudahoom.github.io/techencyclopedia/ai/): dedicated learning and reference section.
- The original Tech Encyclopedia remains at the project root. Its full PDF is unchanged.
- The font is [Adobe Source Sans 3](https://github.com/adobe-fonts/source-sans), distributed under the [SIL Open Font License](assets/OFL-source-sans-3.txt).
