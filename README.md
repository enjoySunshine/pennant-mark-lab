# pennant-mark-lab

A team pennant comparison built with the local `svgpath` library.

- `pennant-mark.svg` — the required composition: scale-first and translate-first enlarged flags plus the four-decimal decomposed emblem arc.
- `path-study.svg` — the full transformation study (rotation, skew, tick rounding, ribbon, and smooth-curve expansion).
- `scripts/build-pennant-mark.js` — regenerates both SVG files from the exact path operations.
- `scripts/verify-pennant-mark.js` — checks the documented path strings and SVG contents.

```sh
npm run build:mark
npm run verify:mark
npm test
```

The emblem cubic is emitted as `M8 4C11.3137 4 14 6.6863 14 10`, using normal four-decimal rounding rather than truncation to `6.6862`.
