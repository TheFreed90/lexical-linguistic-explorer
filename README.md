# Lexical Linguistic Explorer

A browser-based vocabulary exploration prototype for educators, students and independent learners.

## Current features

- Import plain-text documents and count word occurrences.
- Display a frequency table, word cloud and summary statistics.
- Export results as CSV.
- Filter common stop words.

The current implementation is a prototype. Grammatical categories and lemmas are heuristic estimates, definitions are placeholders rather than dictionary entries, and PDF/DOCX extraction is not implemented. French accents and other Unicode text require improved tokenization. Do not use the simulated linguistic results as authoritative reference data.

## Getting started

Install Node.js and npm, then run from the repository root:

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. To create a production build, run `npm run build`; to preview it, run `npm run preview`.

The application uses React, TypeScript, Vite, Tailwind CSS and shadcn/ui. The current text-analysis implementation processes input in the browser. Review dependencies and the hosting environment before handling sensitive documents.

## Roadmap

- Improve Unicode-aware tokenization and language-specific stop-word filtering.
- Replace placeholder linguistic annotations with validated, reproducible analysis.
- Implement real PDF and DOCX extraction.
- Add regression tests, accessibility checks and multilingual support.

## Contributions

Bug reports and pull requests are welcome. Use synthetic or rights-cleared examples and do not include personal information in reports or sample documents.
