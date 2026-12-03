'use strict';
const assert = require('node:assert/strict');
const { buildAccumulatorSummary } = require('../lib/accumulator');

const tests = [
  ['combines multiple legs to reach 2.00', () => {
    const result = buildAccumulatorSummary([{match:'A vs B',odds:1.4},{match:'C vs D',odds:1.43}]);
    assert.equal(result.legCount, 2); assert.equal(result.totalOdds, 2.002); assert.equal(result.ready, true);
  }],
  ['accepts combined odds through 2.99', () => {
    assert.equal(buildAccumulatorSummary([{match:'A-B',odds:1.5},{match:'C-D',odds:1.99}]).ready, true);
  }],
  ['rejects totals below 2.00', () => {
    assert.equal(buildAccumulatorSummary([{match:'A-B',odds:1.2},{match:'C-D',odds:1.5}]).ready, false);
  }],
  ['rejects totals that display as 3.00 or higher', () => {
    assert.equal(buildAccumulatorSummary([{match:'A-B',odds:1.5},{match:'C-D',odds:2}]).ready, false);
  }],
  ['requires at least two legs', () => {
    assert.equal(buildAccumulatorSummary([{match:'A-B',odds:2.5}]).ready, false);
  }],
  ['rejects duplicate matches regardless of case and spacing', () => {
    assert.equal(buildAccumulatorSummary([{match:'Team A vs Team B',odds:1.5},{match:' team a   vs team b ',odds:1.5}]).ready, false);
  }],
  ['returns an empty summary for no selections', () => {
    assert.deepEqual(buildAccumulatorSummary([]), {legCount:0,totalOdds:null,ready:false});
  }],
  ['handles absent or non-array input safely', () => {
    assert.deepEqual(buildAccumulatorSummary(null), {legCount:0,totalOdds:null,ready:false});
  }]
];

for (const [name, run] of tests) { run(); console.log(`PASS ${name}`); }
console.log(`\n${tests.length}/${tests.length} accumulator tests passed.`);
