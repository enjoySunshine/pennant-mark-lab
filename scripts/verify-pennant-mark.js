'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const {
  ROOT,
  MAIN_SVG,
  STUDY_SVG,
  createArtifacts
} = require('./build-pennant-mark');

const { paths, mainSvg, studySvg } = createArtifacts();

const expected = {
  baseAbsolute: 'M2 5L14 5 11 12 14 19 2 19Z',
  scaleThenTranslate: 'M8 11L32 11 26 25 32 39 8 39Z',
  translateThenScale: 'M12 12L36 12 30 26 36 40 12 40Z',
  rotateOriginRaw: 'M-5 2.0000000000000004l7.347880794884119e-16 12-7-2.9999999999999996-7 3.0000000000000004-7.347880794884119e-16-12z',
  rotateOriginRounded: 'M-5 2l0 12-7-3-7 3 0-12z',
  rotateAboutCenterRaw: 'M15 6L15 18 8 15 1 18 1 6.000000000000002Z',
  skew45Raw: 'M6.999999999999999 5L19 5 23 12 33 19 20.999999999999996 19Z',
  tickRoundedOne: 'M1.3 3.8l4.5-1.4',
  emblemArcFour: 'M8 4C11.3137 4 14 6.6863 14 10',
  ribbonUnshortened: 'M2 10C4 4 8 4 10 10 12 16 16 16 18 10',
  shortArcUnshortened: 'M1 8Q5 2 9 8 13 14 17 8'
};

for (const [key, value] of Object.entries(expected)) {
  assert.strictEqual(paths[key], value, `${key} mismatch`);
}

assert.ok(mainSvg.includes(`d="${expected.scaleThenTranslate}"`), 'main SVG must contain scale-first flag');
assert.ok(mainSvg.includes(`d="${expected.translateThenScale}"`), 'main SVG must contain translate-first flag');
assert.ok(mainSvg.includes(`d="${expected.emblemArcFour}"`), 'main SVG must contain correctly rounded emblem arc');
assert.ok(mainSvg.includes('cy="6.6863"'), 'second control point must use 6.6863');
assert.ok(!mainSvg.includes('6.6862'), 'main artifact must not stop at/truncate to 6.6862');

for (const value of [
  expected.rotateOriginRounded,
  expected.rotateAboutCenterRaw,
  expected.skew45Raw,
  expected.tickRoundedOne,
  expected.ribbonUnshortened,
  expected.shortArcUnshortened
]) {
  assert.ok(studySvg.includes(`d="${value}"`), `study SVG missing ${value}`);
}

for (const file of [MAIN_SVG, STUDY_SVG]) {
  assert.ok(fs.existsSync(file), `missing ${path.relative(ROOT, file)}`);
  const onDisk = fs.readFileSync(file, 'utf8');
  assert.strictEqual(onDisk, file === MAIN_SVG ? mainSvg : studySvg, `${path.basename(file)} is stale; run npm run build:mark`);
  assert.ok(onDisk.includes('xmlns="http://www.w3.org/2000/svg"'), `${file} is not an SVG document`);
}

console.log('pennant mark paths and SVG artifacts verified');
console.log(`- ${path.relative(ROOT, MAIN_SVG)}`);
console.log(`- ${path.relative(ROOT, STUDY_SVG)}`);
