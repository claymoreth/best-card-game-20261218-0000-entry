// A route number always reconstructs both full decks, the cargo and the marks.
// The seeded generator below is the only source of randomness in a deal,
// so replaying the same route number always deals the identical game.
const suits = ['Bolt', 'Flame', 'Star'];
const crew = ['Kit', 'Dash', 'Ink', 'Hoot', 'Fang', 'Viper', 'Baron', 'Bandit', 'Scout'];

function shuffle(items, random) {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function deal(seed) {
  let x = seed >>> 0;
  function random() {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
    return x / 4294967296;
  }
  const deck = Array.from({ length: 18 }, (_, id) => ({
    rank: 2 + (id % 6),
    suit: Math.floor(id / 6),
    art: Math.floor(id / 6) * 3 + (id % 3),
  }));
  const marks = shuffle([0, 0, 0, 1, 1, 1, 2, 2, 2], random);
  const cargo = shuffle([1, 1, 1, 2, 2, 2, 2, 3], random).concat(3);
  const route = marks.map((suit, i) => ({ suit, gold: cargo[i] }));
  return { route, packs: [shuffle(deck, random), shuffle(deck, random)] };
}
