// Pondlight Pairs — the game itself.
// Two canvases show the same scene; the right one carries seven small
// changes. Clicking either picture where a change hides rings it on both,
// counts down what remains, and scores by speed and streak.

import { SCENES } from './scenes.js';
import {
  setSoundEnabled, playFound, playMistake, playHint,
  playSceneComplete, playGameOver,
} from './sound.js';

const WIDTH = 560;
const HEIGHT = 420;
const MAX_MISTAKES = 3;
const HINT_COST = 40;

const els = {
  left: document.getElementById('board-left'),
  right: document.getElementById('board-right'),
  sceneName: document.getElementById('scene-name'),
  sceneNote: document.getElementById('scene-note'),
  statScene: document.getElementById('stat-scene'),
  statLeft: document.getElementById('stat-left'),
  statTime: document.getElementById('stat-time'),
  statScore: document.getElementById('stat-score'),
  statMistakes: document.getElementById('stat-mistakes'),
  pips: document.getElementById('pips'),
  message: document.getElementById('message'),
  overlay: document.getElementById('overlay'),
  overlayTitle: document.getElementById('overlay-title'),
  overlayBody: document.getElementById('overlay-body'),
  btnNext: document.getElementById('btn-next'),
  btnHint: document.getElementById('btn-hint'),
  btnMagnifier: document.getElementById('btn-magnifier'),
  btnRestart: document.getElementById('btn-restart'),
  btnSound: document.getElementById('btn-sound'),
};

const state = {
  sceneIndex: 0,
  found: new Set(),
  mistakes: 0,
  score: 0,
  combo: 0,
  startedAt: 0,
  elapsedBefore: 0,
  timerId: null,
  playing: false,
  hintUntil: 0,
  hintDiff: null,
  wrongMarks: [],
  soundOn: true,
  magnifier: false,
  lens: null, // { altered, x, y } while the pointer is over a board
};

const lensBuffer = document.createElement('canvas');
lensBuffer.width = WIDTH;
lensBuffer.height = HEIGHT;

function scene() {
  return SCENES[state.sceneIndex];
}

function remaining() {
  return scene().diffs.filter((d) => !state.found.has(d.id));
}

function formatTime(ms) {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function elapsedMs() {
  return state.elapsedBefore + (state.playing ? Date.now() - state.startedAt : 0);
}

function drawBoard(canvas, altered) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  const alt = altered ? new Set(scene().diffs.map((d) => d.id)) : new Set();
  scene().draw(ctx, alt);

  // rings on found differences, mirrored on both pictures
  for (const diff of scene().diffs) {
    if (!state.found.has(diff.id)) continue;
    ctx.strokeStyle = '#c8552e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, diff.r * 0.82, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, diff.r * 0.82 + 3.4, 0, Math.PI * 2);
    ctx.stroke();
  }

  // fading crosses where a wrong click landed
  const now = Date.now();
  state.wrongMarks = state.wrongMarks.filter((m) => now - m.at < 900);
  for (const mark of state.wrongMarks) {
    if (mark.altered !== altered) continue;
    const fade = 1 - (now - mark.at) / 900;
    ctx.strokeStyle = `rgba(190,40,40,${0.9 * fade})`;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    const r = 13;
    ctx.beginPath();
    ctx.moveTo(mark.x - r, mark.y - r);
    ctx.lineTo(mark.x + r, mark.y + r);
    ctx.moveTo(mark.x + r, mark.y - r);
    ctx.lineTo(mark.x - r, mark.y + r);
    ctx.stroke();
  }

  // hint pulse around one unfound difference
  if (state.hintDiff && now < state.hintUntil) {
    const t = (state.hintUntil - now) / 1600;
    const pulse = 1 + 0.16 * Math.sin(now / 90);
    ctx.strokeStyle = `rgba(217,164,65,${Math.min(1, t * 1.6)})`;
    ctx.lineWidth = 4;
    ctx.setLineDash([9, 7]);
    ctx.beginPath();
    ctx.arc(state.hintDiff.x, state.hintDiff.y, state.hintDiff.r * 1.25 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // magnifier lens: a 2x circular zoom following the pointer
  if (state.magnifier && state.lens && state.lens.altered === altered) {
    const { x, y } = state.lens;
    const radius = 74;
    const zoom = 2;
    lensBuffer.getContext('2d').drawImage(canvas, 0, 0);
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(
      lensBuffer,
      x - radius / zoom, y - radius / zoom, (radius * 2) / zoom, (radius * 2) / zoom,
      x - radius, y - radius, radius * 2, radius * 2,
    );
    ctx.restore();
    ctx.strokeStyle = '#8a6238';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, radius - 4, Math.PI * 1.05, Math.PI * 1.55);
    ctx.stroke();
    ctx.strokeStyle = '#6b4a2f';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + radius * 0.72, y + radius * 0.72);
    ctx.lineTo(x + radius * 1.18, y + radius * 1.18);
    ctx.stroke();
  }
}

function drawBoth() {
  drawBoard(els.left, false);
  drawBoard(els.right, true);
}

function refreshHud() {
  els.statScene.textContent = `${state.sceneIndex + 1} / ${SCENES.length}`;
  els.statLeft.textContent = String(remaining().length);
  els.statScore.textContent = String(state.score);
  els.statTime.textContent = formatTime(elapsedMs());
  els.statMistakes.textContent =
    '♥'.repeat(MAX_MISTAKES - state.mistakes) + '♡'.repeat(state.mistakes);
  els.pips.replaceChildren(
    ...scene().diffs.map((d) => {
      const pip = document.createElement('span');
      pip.className = 'pip' + (state.found.has(d.id) ? ' found' : '');
      return pip;
    }),
  );
}

function say(text) {
  els.message.textContent = text;
}

function startTimer() {
  stopTimer();
  state.timerId = setInterval(() => {
    els.statTime.textContent = formatTime(elapsedMs());
    if (state.hintDiff && Date.now() < state.hintUntil + 60) drawBoth();
    if (state.wrongMarks.length) drawBoth();
  }, 120);
}

function stopTimer() {
  if (state.timerId) clearInterval(state.timerId);
  state.timerId = null;
}

function loadScene(index, keepScore = true) {
  state.sceneIndex = index;
  state.found = new Set();
  state.mistakes = 0;
  state.combo = 0;
  state.hintDiff = null;
  state.wrongMarks = [];
  if (!keepScore) state.score = 0;
  state.elapsedBefore = 0;
  state.startedAt = Date.now();
  state.playing = true;
  els.overlay.hidden = true;
  els.sceneName.textContent = scene().name;
  els.sceneNote.textContent = scene().note;
  say(`${scene().diffs.length} differences are hiding in this scene. Click one on either picture.`);
  drawBoth();
  refreshHud();
  startTimer();
}

function sceneComplete() {
  state.playing = false;
  state.elapsedBefore = elapsedMs();
  stopTimer();
  const seconds = Math.max(1, Math.floor(state.elapsedBefore / 1000));
  const bonus = Math.max(0, 300 - seconds * 2) + (MAX_MISTAKES - state.mistakes) * 50;
  state.score += bonus;
  playSceneComplete();
  refreshHud();
  const last = state.sceneIndex === SCENES.length - 1;
  els.overlayTitle.textContent = last ? 'Every pair matched!' : 'Scene complete';
  els.overlayBody.textContent = last
    ? `All four scenes solved. Final score ${state.score}, with a ${bonus}-point finish bonus. Sharp eyes!`
    : `Found them all in ${formatTime(state.elapsedBefore)} with ${state.mistakes} mistake${state.mistakes === 1 ? '' : 's'}. Finish bonus +${bonus}. Score so far: ${state.score}.`;
  els.btnNext.textContent = last ? 'Play again' : 'Next scene';
  els.overlay.hidden = false;
  say('Beautifully spotted.');
}

function gameOver() {
  state.playing = false;
  state.elapsedBefore = elapsedMs();
  stopTimer();
  playGameOver();
  els.overlayTitle.textContent = 'Out of hearts';
  els.overlayBody.textContent =
    `${remaining().length} difference${remaining().length === 1 ? '' : 's'} still hiding in ${scene().name}. ` +
    'Take another look — the pictures reward a slow eye.';
  els.btnNext.textContent = 'Try this scene again';
  els.overlay.hidden = false;
  say('Three mistakes — the scene wins this round.');
}

function handleClick(canvas, altered) {
  return (event) => {
    if (!state.playing) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * WIDTH;
    const y = ((event.clientY - rect.top) / rect.height) * HEIGHT;
    const hit = remaining().filter((d) => Math.hypot(d.x - x, d.y - y) <= d.r).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
    if (hit) {
      state.found.add(hit.id);
      state.combo += 1;
      const points = 100 + (state.combo - 1) * 25;
      state.score += points;
      if (state.hintDiff && state.hintDiff.id === hit.id) state.hintDiff = null;
      playFound(state.combo);
      say(`Found it — ${hit.label}. +${points}${state.combo > 1 ? ` (streak ×${state.combo})` : ''}. ${remaining().length} to go.`);
      drawBoth();
      refreshHud();
      if (remaining().length === 0) sceneComplete();
    } else {
      state.mistakes += 1;
      state.combo = 0;
      state.score = Math.max(0, state.score - 30);
      state.wrongMarks.push({ x, y, altered, at: Date.now() });
      playMistake();
      say(state.mistakes >= MAX_MISTAKES
        ? 'That was the last heart.'
        : `Not there — ${MAX_MISTAKES - state.mistakes} heart${MAX_MISTAKES - state.mistakes === 1 ? '' : 's'} left.`);
      drawBoth();
      refreshHud();
      if (state.mistakes >= MAX_MISTAKES) gameOver();
    }
  };
}

function useHint() {
  if (!state.playing || remaining().length === 0) return;
  const pool = remaining();
  state.hintDiff = pool[Math.floor(Math.random() * pool.length)];
  state.hintUntil = Date.now() + 1600;
  state.score = Math.max(0, state.score - HINT_COST);
  state.combo = 0;
  playHint();
  say(`A golden ring shimmers near one of them. (−${HINT_COST})`);
  drawBoth();
  refreshHud();
}

els.left.addEventListener('click', handleClick(els.left, false));
els.right.addEventListener('click', handleClick(els.right, true));

function trackLens(canvas, altered) {
  canvas.addEventListener('pointermove', (event) => {
    if (!state.magnifier) return;
    const rect = canvas.getBoundingClientRect();
    state.lens = {
      altered,
      x: ((event.clientX - rect.left) / rect.width) * WIDTH,
      y: ((event.clientY - rect.top) / rect.height) * HEIGHT,
    };
    drawBoth();
  });
  canvas.addEventListener('pointerleave', () => {
    if (state.lens && state.lens.altered === altered) {
      state.lens = null;
      drawBoth();
    }
  });
}
trackLens(els.left, false);
trackLens(els.right, true);

function toggleMagnifier() {
  state.magnifier = !state.magnifier;
  if (!state.magnifier) state.lens = null;
  els.btnMagnifier.setAttribute('aria-pressed', String(state.magnifier));
  els.btnMagnifier.textContent = state.magnifier ? 'Magnifier on' : 'Magnifier';
  say(state.magnifier
    ? 'Magnifier on — sweep the lens over either picture, then click what you find.'
    : 'Magnifier off.');
  drawBoth();
}
els.btnMagnifier.addEventListener('click', toggleMagnifier);
els.btnHint.addEventListener('click', useHint);
els.btnRestart.addEventListener('click', () => loadScene(state.sceneIndex));
els.btnSound.addEventListener('click', () => {
  state.soundOn = !state.soundOn;
  setSoundEnabled(state.soundOn);
  els.btnSound.textContent = state.soundOn ? 'Sound on' : 'Sound off';
  els.btnSound.setAttribute('aria-pressed', String(state.soundOn));
});
els.btnNext.addEventListener('click', () => {
  if (state.sceneIndex === SCENES.length - 1 && remaining().length === 0) {
    loadScene(0, false);
  } else if (remaining().length === 0) {
    loadScene(state.sceneIndex + 1);
  } else {
    loadScene(state.sceneIndex);
  }
});
document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') useHint();
  if (key === 'm') toggleMagnifier();
  if (key === 'r' && state.playing) loadScene(state.sceneIndex);
  if ((key === 'n' || key === 'enter') && !els.overlay.hidden) els.btnNext.click();
});

// Screenshot / demo entry points: ?scene=2&found=3&score=450&time=74
// renders a mid-game state exactly as a player would see it.
const params = new URLSearchParams(location.search);
const startScene = Math.min(SCENES.length - 1, Math.max(0, Number(params.get('scene') ?? 0) || 0));
loadScene(startScene, false);
if (params.has('found')) {
  const n = Math.min(scene().diffs.length - 1, Math.max(0, Number(params.get('found')) || 0));
  scene().diffs.slice(0, n).forEach((d) => state.found.add(d.id));
  state.score = Number(params.get('score') ?? n * 125) || 0;
  state.elapsedBefore = (Number(params.get('time') ?? 64) || 0) * 1000;
  state.startedAt = Date.now();
  say(`${remaining().length} differences still hiding. Click one on either picture.`);
  drawBoth();
  refreshHud();
}
if (params.has('lens')) {
  state.magnifier = true;
  els.btnMagnifier.setAttribute('aria-pressed', 'true');
  els.btnMagnifier.textContent = 'Magnifier on';
  state.lens = { altered: true, x: 356, y: 290 };
  drawBoth();
}
