// Hand-cut slab capitals on a 60 x 90 block. Both inks use the same plate.
const typecase = {
  S: 'M0 59H19V72H39V56L0 44V10L10 0H49L59 10V30H40V18H20V31L59 43V80L49 90H10L0 80Z',
  U: 'M0 0H28V15H24V72H36V15H32V0H60V15H56V80L46 90H14L4 80V15H0Z',
  N: 'M0 0H24L40 46V15H35V0H60V15H56V90H39L20 41V75H25V90H0V75H4V15H0Z',
  D: 'M0 0H45L59 14V76L45 90H0V75H5V15H0ZM25 18V72H35L39 68V22L35 18Z',
  O: 'M0 11L11 0H49L60 11V79L49 90H11L0 79ZM21 18V72H39V18Z',
  W: 'M0 0H26V15H21L23 54L30 30L37 54L39 15H34V0H60V15H56L51 90H35L30 65L25 90H9L4 15H0Z',
  E: 'M0 0H58V29H40V18H25V36H46V53H25V72H40V61H58V90H0V75H5V15H0Z',
  X: 'M0 0H28V15H25L30 26L35 15H32V0H60V15H55L41 44L56 75H60V90H32V75H35L30 63L25 75H28V90H0V75H4L19 44L5 15H0Z',
  P: 'M0 0H49L59 10V47L49 57H25V75H32V90H0V75H5V15H0ZM25 17V40H39V17Z',
  R: 'M0 0H49L59 10V41L48 50L56 75H60V90H38L30 56H25V75H30V90H0V75H5V15H0ZM25 17V39H39V17Z',
  V: 'M0 0H28V15H24L30 57L36 15H32V0H60V15H56L41 90H19L4 15H0Z',
  I: 'M5 0H55V16H41V74H55V90H5V74H19V16H5Z',
  C: 'M1 11L12 0H49L59 10V34H39V18H22V72H39V56H59V80L49 90H12L1 79Z',
  T: 'M0 0H60V32H45V17H40V74H47V90H13V74H20V17H15V32H0Z',
  Y: 'M0 0H27V15H23L30 34L37 15H33V0H60V15H56L40 53V75H47V90H13V75H20V53L4 15H0Z',
  F: 'M0 0H58V31H40V18H25V38H47V55H25V75H32V90H0V75H5V15H0Z',
  A: 'M0 90V75H4L17 0H43L56 75H60V90H32V75H36L35 65H25L24 75H28V90ZM26 50H34L30 20Z',
  L: 'M0 0H32V15H25V72H40V57H58V90H0V75H5V15H0Z',
};

// A word is stamped twice from the same plate: once offset as the shadow
// ink, once on top in the face colour, so the poster type needs no font.
function press(word, color = 'var(--paper)', shadow = 'var(--ink)') {
  const plate = Array.from(
    word,
    (letter, i) => `<path transform="translate(${i * 67},0)" d="${typecase[letter]}"/>`,
  ).join('');
  return (
    `<svg role="img" aria-label="${word}" viewBox="-5 -5 ${word.length * 67 + 6} 110"` +
    ` fill-rule="evenodd" preserveAspectRatio="none">` +
    `<g stroke-linejoin="round" stroke="${shadow}" stroke-width="6" fill="${shadow}"` +
    ` transform="translate(2,6)">${plate}</g>` +
    `<g fill="${color}" stroke="${shadow}" stroke-width="3">${plate}</g></svg>`
  );
}

function badge(suit) {
  const shapes = [
    'M16 1H28L18 13H27L5 32L12 19H4Z',
    'M17 0C18 8 5 12 5 20C5 34 28 35 28 19Q28 12 22 8L21 15Q21 6 17 0M16 17Q23 26 16 29Q10 28 16 17',
    'M16 0L20 11L32 11L22 19L26 31L16 24L6 31L10 19L0 11L12 11Z',
  ];
  return (
    `<svg class="sigil" viewBox="0 0 32 32" aria-label="${suits[suit]}" role="img">` +
    `<path fill="currentColor" d="${shapes[suit]}" fill-rule="evenodd"/></svg>`
  );
}

function card(c, button = false, i = 0, chosen = false) {
  const tag = button ? 'button' : 'div';
  const pickAttrs = button ? `data-pick="${i}" aria-pressed="${chosen}"` : '';
  const keyHint = button ? `<kbd>${i + 1}</kbd>` : '';
  return (
    `<${tag} class="card suit${c.suit} ${chosen ? 'picked' : ''}"` +
    ` style="--delay:${i * 50}ms" ${pickAttrs}` +
    ` aria-label="${crew[c.art]}, ${c.rank} ${suits[c.suit]}">` +
    `<div class="art"><img src="${c.art}.webp" alt="" draggable="false">` +
    `<b>${c.rank}</b><span>${badge(c.suit)}</span></div>` +
    `<div class="name">${crew[c.art]}</div>` +
    `<div class="stripe">${suits[c.suit]}</div>${keyHint}</${tag}>`
  );
}
