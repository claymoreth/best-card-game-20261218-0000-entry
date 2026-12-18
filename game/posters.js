// The two poster screens: the title bill and the wanted-poster ending.
// Both are plain repaint-from-state, like the table between them.
function tools() {
  return (
    `<button id="rules">How to play</button>` +
    `<button id="sound" aria-label="Toggle sound" aria-pressed="${sound}">` +
    `${sound ? '♪ On' : '♪ Off'}</button>`
  );
}

function title() {
  view = 'title';
  scene.className = 'poster title';
  const saved = readSave();
  const stats = record();
  const recordLine =
    stats.w + stats.l
      ? `WON ${stats.w} &nbsp; / &nbsp; LOST ${stats.l} &nbsp; / &nbsp; BEST STREAK ${stats.best}`
      : '1 PLAYER &nbsp; • &nbsp; 3 LEVELS &nbsp; • &nbsp; 2 MIN';
  scene.innerHTML =
    `<nav>${tools()}</nav>` +
    `<div class="branding">` +
    `<div class="eyebrow">★ &nbsp; A NINE-CAR CARD HEIST &nbsp; ★</div>` +
    `<h1>${press('SUNDOWN', '#ffedb5')}${press('EXPRESS', '#f74420')}</h1></div>\n` +
    ` <div class="menu"><div class="pitch">Outplay the law. Ride away with $9.</div>\n` +
    ` ${saved ? `<button id="resume" class="action">Resume • Car ${saved.moves.length + 1}</button>` : ''}\n` +
    ` <button id="start" class="${saved ? 'secondary' : 'action'}">` +
    `${saved ? 'New heist' : 'Start heist'} &nbsp; ▸</button>\n` +
    ` <button id="level" title="Change difficulty">` +
    `‹ &nbsp; ${ranks[level]} &nbsp; · &nbsp; ${['Easy', 'Normal', 'Hard'][level]} &nbsp; ›</button>\n` +
    ` </div>` +
    `<div class="fan">${card({ rank: 5, suit: 0, art: 0 })}` +
    `${card({ rank: 7, suit: 1, art: 3 })}${card({ rank: 6, suit: 2, art: 7 })}</div>\n` +
    ` <div class="record">${recordLine}</div>`;
}

function ending() {
  view = 'end';
  const [you, law] = state.sides;
  const won = you.gold > law.gold;
  const hauls = state.log.filter((x) => x.win).length;
  const top = Math.max(...state.log.map((e) => e.play.total));
  scene.className = 'poster end ' + (won ? 'escape' : 'jail');
  scene.innerHTML =
    `<nav><button id="home">Title</button>${tools()}</nav>` +
    `<section class="bill"><label>★ &nbsp; SUNDOWN EXPRESS &nbsp; ★</label>` +
    `<h1>${press(won ? 'VICTORY' : 'DEFEAT', won ? '#ffdb67' : '#f84c2b')}</h1>` +
    `<p>${won ? 'You made a clean getaway!' : 'Hoot caught you at the border.'}</p>\n` +
    ` <div class="totals"><div>YOU<strong class="blue">$${you.gold}</strong></div>` +
    `<span>vs</span>` +
    `<div>THE LAW<strong class="red">$${law.gold}</strong></div></div>\n` +
    ` <div class="marks">` +
    `${state.log
      .map(
        (x, i) =>
          `<span class="${x.win ? 'took' : 'lost'}" title="Car ${i + 1}">$${x.car.gold}</span>`,
      )
      .join('')}</div>\n` +
    ` <div class="summary">${hauls} cars taken &nbsp; • &nbsp; ${top} best power` +
    ` &nbsp; • &nbsp; ${record().streak} streak</div>\n` +
    ` <button class="action" id="start">New heist &nbsp; ▸</button>` +
    `<div class="sub"><button id="retry">Retry route</button>` +
    `<button id="review">View ledger</button></div>\n` +
    ` <small>${ranks[state.level]} &nbsp; / &nbsp; ROUTE ${state.seed}</small></section>`;
  shower(won);
  playSound(won ? 'win' : 'loss');
}
