// The card in the rear seat scores the mark and stays aboard to lead the next car.
// Pair, run and mark bonuses all stack on top of the two base ranks.
function combo(lead, pick, car, reverse) {
  const next = reverse ? lead : pick;
  const pair = lead.suit === pick.suit ? 3 : 0;
  const run = Math.abs(lead.rank - pick.rank) === 1 ? 3 : 0;
  const mark = next.suit === car.suit ? 2 : 0;
  return {
    lead,
    pick,
    next,
    pair,
    run,
    mark,
    reverse,
    total: lead.rank + pick.rank + pair + run + mark,
  };
}

function allPlays(side, car) {
  return side.hand.flatMap((card, i) =>
    (side.switches ? [false, true] : [false]).map((flip) => ({
      i,
      ...combo(side.lead, card, car, flip),
    })),
  );
}

function beats(a, b, priority) {
  return a.total > b.total || (a.total === b.total && priority === 0);
}
