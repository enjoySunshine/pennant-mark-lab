'use strict';

const fs = require('fs');
const path = require('path');
const svgpath = require(path.join(__dirname, '..', 'index.js'));

const ROOT = path.resolve(__dirname, '..');
const MAIN_SVG = path.join(ROOT, 'pennant-mark.svg');
const STUDY_SVG = path.join(ROOT, 'path-study.svg');

const BASE_RELATIVE = 'M2 5l12 0-3 7 3 7-12 0z';
const BASE_ABSOLUTE = 'M2 5L14 5 11 12 14 19 2 19Z';
const TICK_INPUT = 'M1.26 3.84l4.55 -1.49';
const EMBLEM_ARC_INPUT = 'M8 4A6 6 0 0 1 14 10';
const RIBBON_INPUT = 'M2,10C4,4 8,4 10,10S16,16 18,10';
const SHORT_ARC_INPUT = 'M1,8Q5,2 9,8T17,8';

function computePaths() {
  return {
    baseRelative: svgpath(BASE_RELATIVE).toString(),
    baseAbsolute: svgpath(BASE_ABSOLUTE).toString(),
    scaleThenTranslate: svgpath(BASE_ABSOLUTE).scale(2).translate(4, 1).toString(),
    translateThenScale: svgpath(BASE_ABSOLUTE).translate(4, 1).scale(2).toString(),
    rotateOriginRaw: svgpath(BASE_RELATIVE).rotate(90).toString(),
    rotateOriginRounded: svgpath(BASE_RELATIVE).rotate(90).round(0).toString(),
    rotateAboutCenterRaw: svgpath(BASE_ABSOLUTE).rotate(90, 8, 12).toString(),
    rotateAboutCenterRounded: svgpath(BASE_ABSOLUTE).rotate(90, 8, 12).round(0).toString(),
    skew45Raw: svgpath(BASE_ABSOLUTE).skewX(45).toString(),
    skew45Rounded: svgpath(BASE_ABSOLUTE).skewX(45).round(0).toString(),
    tickRoundedOne: svgpath(TICK_INPUT).round(1).toString(),
    emblemArcFour: svgpath(EMBLEM_ARC_INPUT).unarc().round(4).toString(),
    ribbonUnshortened: svgpath(RIBBON_INPUT).unshort().toString(),
    shortArcUnshortened: svgpath(SHORT_ARC_INPUT).unshort().toString()
  };
}

function xml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const MONO_FONT = "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace";
const SANS_FONT = "Inter, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif";

function renderMainSvg(p) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="880" height="1040" viewBox="0 0 44 52" role="img" aria-labelledby="pennant-title pennant-desc">
  <title id="pennant-title">Two enlarged pennant orders with the decomposed emblem arc</title>
  <desc id="pennant-desc">The scale-first pennant is ${xml(p.scaleThenTranslate)}. The translate-first pennant is ${xml(p.translateThenScale)}. The decomposed team-emblem cubic is ${xml(p.emblemArcFour)}; its second control Y is rounded to 6.6863.</desc>

  <rect x="0" y="0" width="44" height="52" fill="#f8fafc"/>
  <rect x="0.35" y="0.35" width="43.3" height="51.3" rx="1.1" fill="none" stroke="#dbe3ee" stroke-width="0.18"/>

  <g id="order-comparison">
    <g id="flag-fills" stroke="none">
      <path id="flag-scale-then-translate-fill" data-order="scale-2-then-translate-4-1"
            d="${p.scaleThenTranslate}" fill="#2563eb" fill-opacity="0.12"/>
      <path id="flag-translate-then-scale-fill" data-order="translate-4-1-then-scale-2"
            d="${p.translateThenScale}" fill="#e11d48" fill-opacity="0.11"/>
    </g>
    <g id="flag-strokes" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path id="flag-scale-then-translate" data-order="scale-2-then-translate-4-1" data-points="8,11 32,11 26,25 32,39 8,39"
            d="${p.scaleThenTranslate}" stroke="#1d4ed8" stroke-width="0.34"/>
      <path id="flag-translate-then-scale" data-order="translate-4-1-then-scale-2" data-points="12,12 36,12 30,26 36,40 12,40"
            d="${p.translateThenScale}" stroke="#be123c" stroke-width="0.34"/>
    </g>
  </g>

  <g id="decomposed-emblem-arc" aria-label="Decomposed arc rounded to four decimal places">
    <g id="cubic-control-handles" fill="none" stroke="#047857" stroke-width="0.16" stroke-dasharray="0.45 0.35" opacity="0.58">
      <path d="M8 4L11.3137 4"/>
      <path d="M14 10L14 6.6863"/>
    </g>
    <path id="emblem-cubic-rounded-four" d="${p.emblemArcFour}" fill="none" stroke="#059669" stroke-width="0.46" stroke-linecap="round"/>
    <g id="arc-endpoints" fill="#ffffff" stroke="#047857" stroke-width="0.2">
      <circle cx="8" cy="4" r="0.32"/>
      <circle cx="14" cy="10" r="0.32"/>
    </g>
    <g id="arc-control-points">
      <circle cx="11.3137" cy="4" r="0.34" fill="#047857"/>
      <circle cx="14" cy="6.6863" r="0.34" fill="#047857"/>
    </g>
    <text x="11.3137" y="3.25" text-anchor="middle" font-family="${SANS_FONT}" font-size="0.88" fill="#047857">11.3137</text>
    <text x="14.55" y="6.58" font-family="${SANS_FONT}" font-size="1.02" font-weight="700" fill="#047857">y₂ = 6.6863</text>
  </g>

  <g id="legend" font-family="${MONO_FONT}" font-size="0.92" fill="#334155">
    <rect x="2" y="42.15" width="2.25" height="1.05" rx="0.18" fill="#2563eb" fill-opacity="0.16" stroke="#1d4ed8" stroke-width="0.16"/>
    <text x="4.9" y="43.02">A scale×2 → translate(+4,+1)  ${xml(p.scaleThenTranslate)}</text>

    <rect x="2" y="44.35" width="2.25" height="1.05" rx="0.18" fill="#e11d48" fill-opacity="0.15" stroke="#be123c" stroke-width="0.16"/>
    <text x="4.9" y="45.22">B translate(+4,+1) → scale×2  ${xml(p.translateThenScale)}</text>

    <line x1="2" y1="47.35" x2="4.25" y2="47.35" stroke="#059669" stroke-width="0.42" stroke-linecap="round"/>
    <text x="4.9" y="47.68">emblem cubic, 4 dp  ${xml(p.emblemArcFour)}</text>

    <text x="2" y="50.35" font-family="${SANS_FONT}" font-size="0.98" fill="#475569">Correct four-decimal rounding keeps the emblem control Y at 6.6863.</text>
  </g>
</svg>
`;
}

function studyPath(id, label, d, color, width, extra = '') {
  return `    <path id="${id}" data-label="${xml(label)}" d="${xml(d)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${extra}/>\n`;
}

function renderStudySvg(p) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="860" viewBox="-21 0 60 43" role="img" aria-labelledby="study-title">
  <title id="study-title">Pennant path transformation study</title>
  <rect x="-21" y="0" width="60" height="43" fill="#ffffff"/>
  <g id="native-coordinate-study">
${studyPath('study-base-absolute', 'base absolute', p.baseAbsolute, '#64748b', 0.28)}
${studyPath('study-scale-then-translate', 'scale then translate', p.scaleThenTranslate, '#1d4ed8', 0.32)}
${studyPath('study-translate-then-scale', 'translate then scale', p.translateThenScale, '#be123c', 0.32, ' stroke-dasharray="0.9 0.55"')}
${studyPath('study-rotate-origin-rounded', 'rotate origin rounded', p.rotateOriginRounded, '#7c3aed', 0.3)}
${studyPath('study-rotate-center-raw', 'rotate around 8,12 raw', p.rotateAboutCenterRaw, '#0891b2', 0.28)}
${studyPath('study-skew-45-raw', 'skewX 45 raw', p.skew45Raw, '#ea580c', 0.28)}
${studyPath('study-tick-rounded', 'small tick one decimal', p.tickRoundedOne, '#16a34a', 0.34)}
${studyPath('study-emblem-arc-four', 'emblem arc cubic four decimals', p.emblemArcFour, '#059669', 0.46)}
${studyPath('study-ribbon-unshortened', 'ribbon S unshortened', p.ribbonUnshortened, '#db2777', 0.32)}
${studyPath('study-short-arc-unshortened', 'short arc T unshortened', p.shortArcUnshortened, '#9333ea', 0.32)}
  </g>
</svg>
`;
}

function createArtifacts() {
  const paths = computePaths();
  return {
    paths,
    mainSvg: renderMainSvg(paths),
    studySvg: renderStudySvg(paths)
  };
}

function build() {
  const artifacts = createArtifacts();
  fs.writeFileSync(MAIN_SVG, artifacts.mainSvg, 'utf8');
  fs.writeFileSync(STUDY_SVG, artifacts.studySvg, 'utf8');
  console.log(`wrote ${path.relative(ROOT, MAIN_SVG)}`);
  console.log(`wrote ${path.relative(ROOT, STUDY_SVG)}`);
  console.log(`emblem arc: ${artifacts.paths.emblemArcFour}`);
  return artifacts;
}

if (require.main === module) {
  build();
}

module.exports = {
  ROOT,
  MAIN_SVG,
  STUDY_SVG,
  computePaths,
  renderMainSvg,
  renderStudySvg,
  createArtifacts,
  build
};
