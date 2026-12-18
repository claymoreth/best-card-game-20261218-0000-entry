// One duel is nine cars: preview a play freely, then resolveCar commits it
// and fixes the law's next intent before the player picks again.
function createDuel(seed, level = 1) {
  const { route, packs } = deal(seed);
  const sides = packs.map((deck) => ({
    gold: 0,
    lead: deck.pop(),
    hand: deck.splice(-4),
    deck,
    switches: 2,
  }));
  const s = { sides, route, seed, level, priority: 0, log: [] };
  s.intent = readTable(s);
  return s;
}

function preview(s, i, reverse) {
  const car = s.route[s.log.length];
  const self = s.sides[0];
  if (!car || !self.hand[i] || (reverse && !self.switches)) {
    throw Error('Illegal play');
  }
  const play = combo(self.lead, self.hand[i], car, reverse);
  return {
    play,
    law: s.intent,
    win: beats(play, s.intent, s.priority),
    car,
    i,
    priority: s.priority,
  };
}

function resolveCar(s, i, reverse) {
  const entry = preview(s, i, reverse);
  const winner = entry.win ? 0 : 1;
  s.sides[winner].gold += entry.car.gold;
  s.priority = 1 - winner;
  for (const [j, move] of [entry.play, entry.law].entries()) {
    const side = s.sides[j];
    side.lead = move.next;
    side.hand[j ? move.i : i] = side.deck.pop();
    if (move.reverse) side.switches--;
  }
  s.log.push(entry);
  s.intent = s.log.length < s.route.length ? readTable(s) : null;
  return entry;
}
