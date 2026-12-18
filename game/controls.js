// Input wiring, loaded last: every handler above it is already defined,
// and the title screen paints as soon as this file finishes.
const scene = document.getElementById('scene');
const book = document.getElementById('book');
const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
let state;
let selected = -1;
let reversed = false;
let busy = false;
let view = 'title';
let level = load('level', 1);
let sound = load('sound', true);

function scaleStage() {
  document.documentElement.style.setProperty(
    '--zoom',
    Math.min(innerWidth / 1280, innerHeight / 800),
  );
}

function start(seed, rank, moves = []) {
  level = rank;
  state = createDuel(seed, rank);
  for (const move of moves) resolveCar(state, ...move);
  view = 'play';
  selected = -1;
  reversed = false;
  save();
  paintTable(true);
  playSound('deal');
}

function fresh() {
  const first = !load('started', false);
  store('started', true);
  start(first ? 1000 : 1000 + Math.floor(Math.random() * 9000), level);
}

function choose(i) {
  selected = i;
  paintTable();
  playSound('pick');
}

function reverse() {
  if (state.sides[0].switches) {
    reversed = !reversed;
    paintTable();
    playSound('flip');
  }
}

function commit() {
  if (selected < 0 || busy) return;
  busy = true;
  const entry = resolveCar(state, selected, reversed);
  if (state.intent) save();
  else settle();
  playSound(entry.win ? 'gold' : 'miss');
  if (!quiet) animateTake(entry);
  function next() {
    busy = false;
    selected = -1;
    reversed = false;
    if (!state.intent) {
      ending();
      return;
    }
    paintTable();
    if (!quiet) {
      for (const [n, i] of [
        ['mine', entry.i],
        ['theirs', entry.law.i],
      ]) {
        scene
          .querySelector(`.${n} .hand`)
          .children[i].animate(
            [
              { transform: 'translateX(45px) rotateY(90deg)' },
              { transform: 'translateX(0) rotateY(0)' },
            ],
            { duration: 280, easing: 'ease-out' },
          );
      }
    }
  }
  if (quiet) next();
  else setTimeout(next, 810);
}

function handle(id) {
  if (busy) return;
  if (book.open) {
    if (id === 'close') book.close();
    return;
  }
  switch (id) {
    case 'home':
      title();
      break;
    case 'start':
      if (view === 'title' && readSave()) {
        popup(
          'Replace saved trip?',
          `<p>Starting a new heist clears your current route.</p>` +
            `<button id="replace">Start over</button>`,
        );
      } else {
        fresh();
      }
      break;
    case 'retry':
      start(state.seed, state.level);
      break;
    case 'level':
      level = (level + 1) % 3;
      store('level', level);
      title();
      break;
    case 'resume': {
      const s = readSave();
      if (s) start(s.seed, s.level, s.moves);
      break;
    }
    case 'sound':
      sound = !sound;
      store('sound', sound);
      document.querySelector('#sound').outerHTML =
        `<button id="sound" aria-label="Toggle sound" aria-pressed="${sound}">` +
        `${sound ? '♪ On' : '♪ Off'}</button>`;
      playSound('pick');
      break;
    case 'rules':
      rules();
      break;
    case 'review':
      if (state) ledger();
      break;
    case 'reverse':
      reverse();
      break;
    case 'play':
      commit();
      break;
  }
}

addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b || busy) return;
  if (b.id === 'replace') {
    book.close();
    fresh();
    return;
  }
  if (b.dataset.pick !== undefined) choose(+b.dataset.pick);
  else handle(b.id);
});

addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey || e.repeat || busy || book.open) return;
  const k = e.key.toLowerCase();
  if (
    k === 'enter' &&
    document.activeElement.tagName === 'BUTTON' &&
    document.activeElement.matches(':focus-visible')
  ) {
    return;
  }
  if (k === '?' || k === 'h') handle('rules');
  else if (k === 'm') handle('sound');
  else if (k === 'escape' && view !== 'title') title();
  else if (k === 'l' && view !== 'title') ledger();
  else if (k === 'enter') {
    e.preventDefault();
    handle(view === 'play' ? 'play' : view === 'end' ? 'retry' : readSave() ? 'resume' : 'start');
  } else if (view === 'play') {
    if (/^[1-4]$/.test(k)) choose(+k - 1);
    if (k === 'r') reverse();
    if (k === 'arrowright' || k === 'arrowleft') {
      choose(selected < 0 ? 0 : (selected + (k === 'arrowright' ? 1 : 3)) % 4);
    }
  }
});

addEventListener('resize', scaleStage);
scaleStage();
title();
