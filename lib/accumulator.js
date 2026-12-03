'use strict';

/** Build the daily 2+ Odds accumulator summary from published selections. */
function buildAccumulatorSummary(selections) {
  const rows = Array.isArray(selections) ? selections : [];
  const distinctMatches = new Set(
    rows.map(item => String(item && item.match || '').trim().replace(/\s+/g, ' ').toLocaleLowerCase())
  );
  const totalOdds = rows.reduce((product, item) => product * Number(item && item.odds), 1);
  return {
    legCount: rows.length,
    totalOdds: rows.length ? Number(totalOdds.toFixed(4)) : null,
    ready: rows.length >= 2 && distinctMatches.size === rows.length &&
      Number.isFinite(totalOdds) && totalOdds >= 2 && totalOdds < 2.995
  };
}

module.exports = { buildAccumulatorSummary };
