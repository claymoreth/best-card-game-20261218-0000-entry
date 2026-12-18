// Intent is fixed at deal time. Neither the player's selection nor a hidden draw is an input.
// Difficulty levels 0, 1 and 2, in the order the title screen cycles them.
const ranks = ['Deputy', 'Sheriff', 'Marshal'];

function followUp(side, move, car) {
  if (!car) return 0;
  const rest = side.hand.filter((_, i) => i !== move.i);
  return Math.max(...rest.map((c) => combo(move.next, c, car, false).total));
}

function readTable(state) {
  const [you, law] = state.sides;
  const t = state.log.length;
  const car = state.route[t];
  const future = state.route[t + 1];
  const replies = allPlays(you, car);
  const options = allPlays(law, car);
  if (state.level === 0) {
    // A green deputy only looks at the first three cards and never switches.
    return options
      .filter((o) => !o.reverse && o.i < 3)
      .sort((a, b) => b.total - a.total)[0];
  }
  function value(move) {
    const next = followUp(law, move, future);
    const cost = move.reverse && future ? 1.15 : 0;
    if (state.level === 1) {
      return move.total * car.gold + next * (future?.gold || 0) * 0.38 - cost;
    }
    // The marshal prices the worst legal counter, sacrificing cheap cars to protect a rich one.
    const worst = Math.min(
      ...replies.map((reply) => {
        const now = beats(reply, move, state.priority) ? -1 : 1;
        const gap = next - followUp(you, reply, future);
        return (
          now * car.gold +
          (future ? Math.tanh((gap - now * 0.5) / 3) * future.gold * 0.82 : 0)
        );
      }),
    );
    return worst + move.total * 0.025 + next * 0.03 - cost * 0.21;
  }
  return options
    .map((move) => ({ move, score: value(move) }))
    .sort((a, b) => b.score - a.score)[0].move;
}
