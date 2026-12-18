// The whole table is repainted from state on every change; nothing here
// keeps its own copy of the score, so the paint can never drift from play.
function rail(route, log) {
  const wagons = route.map((car, i) => {
    const result = log[i];
    const stateClass = result
      ? result.win
        ? 'took'
        : 'lost'
      : i === log.length
        ? 'here'
        : '';
    const owner = result ? (result.win ? 'yours' : 'law') : '';
    const label = result
      ? result.win
        ? 'YOU'
        : 'LAW'
      : i === log.length
        ? 'NOW'
        : i + 1;
    return (
      `<div class="wagon ${stateClass} suit${car.suit}"` +
      ` aria-label="Car ${i + 1}, ${car.gold} gold, ${suits[car.suit]} ${owner}">` +
      `<span>${badge(car.suit)}</span><b>$${car.gold}</b><em>${label}</em></div>`
    );
  });
  return `<div class="train">${wagons.join('')}</div>`;
}

function scoreTicket(side, me) {
  const who = me ? 'Kit • You' : ranks[state.level] + ' Hoot';
  const target = side.gold >= 9 ? 'Majority secured' : 'of $9 to win';
  return (
    `<aside class="ticket"><img src="${me ? 0 : 3}.webp" alt="">` +
    `<strong>${who}</strong><div class="money">$${side.gold}</div>` +
    `<div class="target">${target}</div></aside>`
  );
}

function mathLines(m) {
  if (!m) {
    return `<div class="idle">Pick a partner<br>for ${crew[state.sides[0].lead.art]}.</div>`;
  }
  const bonus = m.pair + m.run + m.mark;
  const perks =
    [m.pair ? 'Pair +3' : '', m.run ? 'Run +3' : '', m.mark ? 'Mark +2' : '']
      .filter(Boolean)
      .join(' · ') || 'Base ranks only';
  return (
    `<div class="sum"><strong>${m.total}</strong>` +
    `<div><b>POWER</b><br>${m.lead.rank} + ${m.pick.rank}${bonus ? ' + ' + bonus : ''}</div></div>` +
    `<div class="perks">${perks}</div>`
  );
}

function controls(m, me) {
  if (!me) {
    const note =
      state.log.length === 8
        ? 'Final showdown'
        : `${m.reverse ? 'Reverses · ' : ''}${crew[m.next.art]} leads next`;
    return (
      `<div class="call"><label>Law’s play</label>${mathLines(m)}` +
      `<small>${note}</small></div>`
    );
  }
  const won = m && beats(m, state.intent, state.priority);
  const switches = state.sides[0].switches;
  const playLabel = m
    ? won
      ? 'Take $' + state.route[state.log.length].gold
      : 'Yield car'
    : 'Choose card';
  return (
    `<div class="call"><div aria-live="polite">${mathLines(m)}</div>` +
    `<button id="reverse" ${switches ? '' : 'disabled'} aria-pressed="${reversed}">` +
    `${reversed ? 'Undo reverse' : 'Reverse'} (${switches}) <kbd>R</kbd></button>` +
    `<button id="play" class="action ${m && !won ? 'risk' : ''}" ${m ? '' : 'disabled'}>` +
    `${playLabel} <kbd>↵</kbd></button></div>`
  );
}

function row(me) {
  const side = state.sides[me ? 0 : 1];
  const idx = me ? selected : state.intent.i;
  const m = me ? (idx < 0 ? null : preview(state, idx, reversed).play) : state.intent;
  let caption;
  if (me) {
    caption = m
      ? state.log.length === 8
        ? 'Last car'
        : `Next lead: <b>${crew[m.next.art]}</b>`
      : 'Pick one card • It leads next turn';
  } else {
    caption = m.reverse ? 'Reverse • Lead stays' : 'Locked in • Checked card plays';
  }
  return (
    `<section class="side ${me ? 'mine' : 'theirs'}">${scoreTicket(side, me)}` +
    `<div class="cards"><div class="lead"><label>LEAD</label>${card(side.lead)}</div>` +
    `<span class="plus">+</span>` +
    `<div class="hand">${side.hand.map((c, i) => card(c, me, i, idx === i)).join('')}</div>` +
    `<div class="caption">${caption}</div></div>${controls(m, me)}</section>`
  );
}

function paintTable(dealing = false) {
  const t = state.log.length;
  const car = state.route[t];
  scene.className = 'felt' + (dealing ? ' dealing' : '');
  scene.innerHTML =
    `<header><button id="home" title="Save and return to title">` +
    `‹ &nbsp; Sundown Express</button>` +
    `<b>ROUTE ${state.seed} &nbsp; / &nbsp; CAR ${t + 1} OF 9</b>` +
    `<nav><button id="review">Ledger</button>${tools()}</nav></header>` +
    `${row(false)}` +
    `<div class="track"><div class="stake"><label>CAR ${t + 1} / 9</label>` +
    `<strong>$${car.gold} at stake</strong></div>${rail(state.route, state.log)}` +
    `<div class="stake"><label>TIES GO TO</label>` +
    `<strong class="${state.priority ? 'red' : 'blue'}">` +
    `${state.priority ? 'The law' : 'You'}</strong></div></div>` +
    `${row(true)}` +
    `<footer><span>Same suit <b>+3</b></span>` +
    `<span>Consecutive <b>+3</b></span>` +
    `<span class="suit${car.suit}">Next lead matches ${badge(car.suit)} ${suits[car.suit]} <b>+2</b></span>` +
    `<span>Bonuses stack</span></footer>`;
}

function animateTake(result) {
  const badge = document.createElement('div');
  badge.className = 'stamp ' + (result.win ? 'blue' : 'red');
  badge.innerHTML =
    `${result.win ? 'You' : 'Law'} +$${result.car.gold} ` +
    `<small>${result.play.total} : ${result.law.total}</small>`;
  scene.append(badge);
  for (const row of scene.querySelectorAll('.side')) {
    const m = row.classList.contains('mine') ? result.play : result.law;
    const pick = row.querySelector('.picked');
    const lead = row.querySelector('.lead .card');
    const dx =
      lead.offsetLeft + lead.parentNode.offsetLeft - pick.offsetLeft - pick.parentNode.offsetLeft;
    const outgoing = m.reverse ? pick : lead;
    outgoing.animate(
      [
        { opacity: 1 },
        { opacity: 0, transform: 'translateY(-35px) rotate(-15deg) scale(.75)' },
      ],
      { duration: 360, fill: 'forwards' },
    );
    if (!m.reverse) {
      pick.animate(
        [
          { transform: 'translateY(-8px)' },
          { transform: `translate(${dx / 2}px,-38px) rotate(-6deg)` },
          { transform: `translateX(${dx}px)` },
        ],
        { duration: 520, fill: 'forwards', easing: 'ease-in-out' },
      );
    }
  }
}
