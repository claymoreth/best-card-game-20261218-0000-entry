// Store only player inputs. Replay recomputes each intent and tally from the route number.
// The in-memory map mirrors every write, so a browser that refuses
// localStorage still keeps the trip and the record for this session.
const memory = new Map();

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem('sx1.' + key)) ?? fallback;
  } catch {
    return memory.get(key) ?? fallback;
  }
}

function store(key, value) {
  memory.set(key, value);
  try {
    localStorage.setItem('sx1.' + key, JSON.stringify(value));
  } catch {}
}

function save() {
  store('trip', {
    seed: state.seed,
    level: state.level,
    moves: state.log.map((e) => [e.i, e.play.reverse]),
  });
}

function readSave() {
  return load('trip', null);
}

function record() {
  return load('stats', { w: 0, l: 0, streak: 0, best: 0 });
}

function settle() {
  const stats = record();
  if (state.sides[0].gold > 8) {
    stats.w++;
    stats.streak++;
    stats.best = Math.max(stats.best, stats.streak);
  } else {
    stats.l++;
    stats.streak = 0;
  }
  store('stats', stats);
  store('trip', null);
}

function popup(name, body) {
  book.innerHTML =
    `<h2 id="heading">${name}</h2>${body}` +
    `<button class="action" id="close">Back &nbsp; ×</button>`;
  book.showModal();
  book.scrollTop = 0;
}

function rules() {
  popup(
    'The heist',
    `<p>Take <b>$9 of $17</b> across nine cars. Each car shows its payout and suit. Both crews have ranks 2–7 in each suit. The law shows its pick first.</p>\n` +
      ` <h3>1 • Pick a partner</h3><p>Add your lead to one of four cards. The partner leads next turn; the old lead leaves. Your hand refills. Higher power takes the car. You win the first tie; after that the last loser wins ties.</p>\n` +
      ` <h3>2 • Stack the bonuses</h3><p>Same suit <b>+3</b>. Consecutive ranks in either order <b>+3</b>. Next lead matches the car’s suit <b>+2</b>. A 5 and 6 of Flame on a Flame car score <b>19</b>.</p>\n` +
      ` <h3>3 • Reverse twice per trip</h3><p>Reverse keeps your current lead and discards the partner instead. The suit bonus for the car now checks your old lead. Preview freely, then commit. Sometimes it pays to yield a cheap car.</p>\n` +
      ` <p class="keys">1–4 Pick &nbsp; / &nbsp; R Reverse &nbsp; / &nbsp; Enter Play &nbsp; / &nbsp; L Ledger &nbsp; / &nbsp; ? Rules &nbsp; / &nbsp; Esc Back</p>`,
  );
}

function breakdown(m) {
  return (
    `${m.lead.rank}+${m.pick.rank}${m.pair ? ' P' : ''}${m.run ? ' R' : ''}` +
    `${m.mark ? ' M' : ''}${m.reverse ? ' ↺' : ''} = <b>${m.total}</b>`
  );
}

function ledger() {
  const rows = state.log
    .map(
      (e, i) =>
        `<tr><td>${i + 1} ${badge(e.car.suit)}</td>` +
        `<td>${breakdown(e.play)}</td><td>${breakdown(e.law)}</td>` +
        `<td>${e.win ? 'You' : 'Law'} +$${e.car.gold}</td></tr>`,
    )
    .join('');
  popup(
    'Heist ledger',
    `<p>Route ${state.seed} • ${ranks[state.level]} &nbsp; / &nbsp; ` +
      `P pair · R run · M mark · ↺ reverse</p>` +
      `<table><thead><tr><th>Car</th><th>You</th><th>Law</th><th>Haul</th></tr></thead>` +
      `<tbody>${rows}</tbody></table>` +
      `${state.log.length ? '' : '<p>No cars settled yet.</p>'}`,
  );
}
