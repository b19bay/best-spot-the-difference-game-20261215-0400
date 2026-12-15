// main.js — boot, the frame loop, and wiring between state, render, input
// and audio. URL parameters (?scene=2&found=3) deep-link a game state.

import { game, scene, startScene, markAt, useHint, tick, SCENES, remaining } from './state.js';
import { initRender, drawFrame, syncHud, showOverlay, hideOverlay, shakePanels } from './render.js';
import { initInput } from './input.js';
import { playFind, playMiss, playHint, playClear, playTimeout } from './audio.js';

let overlayShown = false;

function goToScene(index, keepScore = true) {
  startScene(index, keepScore);
  overlayShown = false;
  hideOverlay();
  syncHud();
}

const els = initRender((i) => goToScene(i));

initInput(els, {
  onMark(x, y) {
    const result = markAt(x, y, performance.now());
    if (result === 'found') playFind(game.streak);
    if (result === 'miss') {
      playMiss();
      shakePanels();
    }
    syncHud();
  },
  onHint() {
    if (useHint(performance.now())) playHint();
    syncHud();
  },
  onRestart() {
    goToScene(game.sceneIndex, false);
  },
  onOverlay() {
    if (remaining() === 0 && game.sceneIndex < SCENES.length - 1) {
      goToScene(game.sceneIndex + 1);
    } else if (remaining() === 0) {
      goToScene(0, false);          // beat the game: fresh run
    } else {
      goToScene(game.sceneIndex);   // timed out: retry the scene
    }
  },
});

// Deep-link state, e.g. index.html?scene=3&found=4&hint=1 — handy for
// sharing a moment and for taking screenshots of real game states.
function applyUrlState() {
  const params = new URLSearchParams(location.search);
  const sceneIdx = Math.min(SCENES.length - 1, Math.max(0, Number(params.get('scene') || 0)));
  startScene(sceneIdx, false);
  const foundCount = Math.min(scene().diffs.length, Math.max(0, Number(params.get('found') || 0)));
  for (let i = 0; i < foundCount; i++) game.found.add(scene().diffs[i].id);
  game.score = foundCount * 125;
  game.streak = foundCount;
  if (params.has('time')) game.timeLeft = Number(params.get('time'));
  if (params.get('hint') === '1') {
    game.hintsLeft -= 1;
    const unfound = scene().diffs.find((d) => !game.found.has(d.id));
    if (unfound) {
      game.hintId = unfound.id;
      game.hintUntil = performance.now() + 60_000;
    }
  }
  if (remaining() === 0) {
    game.cleared.add(scene().id);
    game.running = false;
    game.finished = true;
    overlayShown = true;
    showOverlay();
  }
  game.message = foundCount > 0
    ? `Found: ${scene().diffs[foundCount - 1].label}!`
    : `Find ${scene().diffs.length} differences!`;
  syncHud();
}

applyUrlState();

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  const event = tick(dt, now);
  if (event === 'timeout') playTimeout();
  if (game.finished && !overlayShown) {
    overlayShown = true;
    if (remaining() === 0) playClear();
    showOverlay();
  }
  drawFrame(now);
  syncHud();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
