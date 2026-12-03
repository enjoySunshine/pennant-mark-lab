'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { createArtifacts } = require('../scripts/build-pennant-mark');

describe('pennant mark composition', function () {
  const { paths, mainSvg, studySvg } = createArtifacts();

  it('builds the original absolute pennant corners', function () {
    assert.strictEqual(paths.baseAbsolute, 'M2 5L14 5 11 12 14 19 2 19Z');
  });

  it('distinguishes scale-first and translate-first enlarged flags', function () {
    assert.strictEqual(paths.scaleThenTranslate, 'M8 11L32 11 26 25 32 39 8 39Z');
    assert.strictEqual(paths.translateThenScale, 'M12 12L36 12 30 26 36 40 12 40Z');
  });

  it('rounds the decomposed emblem arc to four decimal places correctly', function () {
    assert.strictEqual(paths.emblemArcFour, 'M8 4C11.3137 4 14 6.6863 14 10');
  });

  it('unshortens the ribbon and quadratic arc', function () {
    assert.strictEqual(
      paths.ribbonUnshortened,
      'M2 10C4 4 8 4 10 10 12 16 16 16 18 10'
    );
    assert.strictEqual(
      paths.shortArcUnshortened,
      'M1 8Q5 2 9 8 13 14 17 8'
    );
  });

  it('applies one-decimal rounding with the parsed start residual', function () {
    assert.strictEqual(paths.tickRoundedOne, 'M1.3 3.8l4.5-1.4');
  });

  it('includes both enlarged flags and the exact arc in pennant-mark.svg', function () {
    const file = path.join(__dirname, '..', 'pennant-mark.svg');
    const svg = fs.readFileSync(file, 'utf8');

    assert.ok(svg.includes('d="M8 11L32 11 26 25 32 39 8 39Z"'));
    assert.ok(svg.includes('d="M12 12L36 12 30 26 36 40 12 40Z"'));
    assert.ok(svg.includes('d="M8 4C11.3137 4 14 6.6863 14 10"'));
    assert.ok(svg.includes('cx="14" cy="6.6863"'));
    assert.ok(!svg.includes('6.6862'));
    assert.strictEqual(svg, mainSvg);
  });

  it('keeps the transformation study artifact populated', function () {
    const file = path.join(__dirname, '..', 'path-study.svg');
    const svg = fs.readFileSync(file, 'utf8');

    assert.ok(svg.includes('M-5 2l0 12-7-3-7 3 0-12z'));
    assert.ok(svg.includes('M15 6L15 18 8 15 1 18 1 6.000000000000002Z'));
    assert.ok(svg.includes('M6.999999999999999 5L19 5 23 12 33 19 20.999999999999996 19Z'));
    assert.strictEqual(svg, studySvg);
  });
});
