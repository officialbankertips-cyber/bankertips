/**
 * Builds the 2+ Odds summary for the current date.
 * A valid accumulator has at least two selections from different matches
 * and combined odds between 2.00 and 2.99 inclusive.
 */
function buildAccumulatorSummary(tips) {
  const selections = Array.isArray(tips) ? tips : [];
  const valid = selections.filter(tip => {
    const odds = Number(tip && tip.odds);
    return Number.isFinite(odds) && odds > 1 && odds <= 1000 &&
      String(tip && (tip.match || `${tip.homeTeam || ""} vs ${tip.awayTeam || ""}`)).trim();
  });

  const distinctMatches = new Set(
    valid.map(tip => String(tip.match || `${tip.homeTeam || ""} vs ${tip.awayTeam || ""}`).trim().toLowerCase())
  );
  const totalOdds = valid.reduce((total, tip) => total * Number(tip.odds), 1);
  const roundedOdds = Number(totalOdds.toFixed(2));
  const legCount = valid.length;
  const ready = legCount >= 2 &&
    distinctMatches.size === legCount &&
    roundedOdds >= 2.00 && roundedOdds <= 2.99;

  return {
    ready,
    legCount,
    totalOdds: Number.isFinite(roundedOdds) ? roundedOdds : 0,
    distinctMatches: distinctMatches.size
  };
}

module.exports = { buildAccumulatorSummary };
