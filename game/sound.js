// Every cue is synthesised live: no audio files ship with the game.
// The context is created lazily on the first cue a user gesture allows.
let audio;

function note(hz, time, length, volume, wave = 'triangle') {
  const source = audio.createOscillator();
  const amp = audio.createGain();
  const t = audio.currentTime + time;
  source.type = wave;
  source.frequency.setValueAtTime(hz, t);
  source.frequency.exponentialRampToValueAtTime(hz * 0.976, t + length);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(volume, t + 0.006);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  source.connect(amp).connect(audio.destination);
  source.start(t);
  source.stop(t + length + 0.02);
}

function playSound(cue) {
  if (!sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === 'suspended') audio.resume();
  const tunes = {
    deal: [110, 165, 220, 330],
    pick: [380, 760],
    flip: [330, 495, 660],
    gold: [587, 880, 1175],
    miss: [196, 147],
    win: [293, 370, 440, 587, 740, 880, 1175],
    loss: [294, 247, 220, 175, 147],
  };
  const final = cue === 'win' || cue === 'loss';
  tunes[cue].forEach((f, i) => {
    const t = i * (final ? 0.135 : 0.06);
    note(f, t, final ? 0.67 : 0.24, 0.14);
    note(f * 2.01, t, 0.11, 0.035, 'sine');
    note(f / 2, t, 0.24, 0.064);
  });
}

function shower(won) {
  if (quiet) return;
  const field = document.getElementById('sparks');
  field.innerHTML = Array.from({ length: 46 }, (_, i) => {
    const color = won ? ['#ffcd52', '#fffaad', '#f09730'][i % 3] : '#261b22';
    const delay = (i % 13) * 0.07;
    const duration = 1.3 + (i % 9) * 0.16;
    return `<i style="left:${(i * 37) % 100}%;background:${color};animation-delay:${delay}s;animation-duration:${duration}s"></i>`;
  }).join('');
}
