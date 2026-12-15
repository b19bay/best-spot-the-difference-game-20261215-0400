// state.js — the rules of Double Take: scenes, scoring, timer, hints.
// Rendering and input read this state; only the functions here mutate it.

import { harborScene, bakeryScene } from './scenes-a.js';
import { glasshouseScene, nightTrainScene } from './scenes-b.js';

export const SCENES = [harborScene, bakeryScene, glasshouseScene, nightTrainScene];
export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);
export const MISS_PENALTY_SECONDS = 5;
export const HINTS_PER_SCENE = 3;

export const game = {
  sceneIndex: 0,
  found: new Set(),        // difference ids found in the current scene
  cleared: new Set(),      // scene ids fully cleared
  score: 0,
  streak: 0,
  bestStreak: 0,
  hintsLeft: HINTS_PER_SCENE,
  hintId: null,            // difference currently ringed by a hint
  hintUntil: 0,
  timeLeft: SCENES[0].time,
  running: true,
  finished: false,         // overlay is up (cleared or timed out)
  marks: [],               // transient find/miss markers {x,y,kind,at}
  particles: [],
  message: '',
  cursor: { x: 280, y: 210, panel: 1, visible: false },
};

export function scene() {
  return SCENES[game.sceneIndex];
}

export function remaining() {
  return scene().diffs.length - game.found.size;
}

export function startScene(index, keepScore = true) {
  game.sceneIndex = index;
  game.found = new Set();
  game.hintsLeft = HINTS_PER_SCENE;
  game.hintId = null;
  game.timeLeft = scene().time;
  game.running = true;
  game.finished = false;
  game.marks = [];
  game.particles = [];
  game.streak = 0;
  if (!keepScore) {
    game.score = 0;
    game.cleared = new Set();
    game.bestStreak = 0;
  }
  game.message = `Find ${scene().diffs.length} differences!`;
}

// Nearest unfound difference within its hit radius, or null.
export function diffAt(x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const diff of scene().diffs) {
    if (game.found.has(diff.id)) continue;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r && dist < bestDist) {
      best = diff;
      bestDist = dist;
    }
  }
  return best;
}

// Mark a point on either panel. Returns 'found' | 'miss' | 'ignored'.
export function markAt(x, y, now) {
  if (!game.running || game.finished) return 'ignored';
  const diff = diffAt(x, y);
  if (diff) {
    game.found.add(diff.id);
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const points = 100 + (game.streak - 1) * 25;
    game.score += points;
    if (game.hintId === diff.id) game.hintId = null;
    game.marks.push({ x: diff.x, y: diff.y, kind: 'found', at: now, label: `+${points}` });
    burst(diff.x, diff.y);
    game.message = `Found: ${diff.label}!`;
    if (remaining() === 0) finishScene(true);
    return 'found';
  }
  game.streak = 0;
  game.timeLeft = Math.max(0, game.timeLeft - MISS_PENALTY_SECONDS);
  game.marks.push({ x, y, kind: 'miss', at: now, label: `−${MISS_PENALTY_SECONDS}s` });
  game.message = `Not there — minus ${MISS_PENALTY_SECONDS} seconds.`;
  if (game.timeLeft <= 0) finishScene(false);
  return 'miss';
}

// Spend a hint: ring one unfound difference for a few seconds.
export function useHint(now) {
  if (!game.running || game.finished || game.hintsLeft <= 0) return null;
  const unfound = scene().diffs.filter((d) => !game.found.has(d.id));
  if (unfound.length === 0) return null;
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - 50);
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  game.hintId = pick.id;
  game.hintUntil = now + 2600;
  game.message = 'Hint: look inside the pulsing ring (−50).';
  return pick;
}

function burst(x, y) {
  const colors = ['#ffd23d', '#ff5d73', '#37c978', '#3d9bc4', '#ff8fb3'];
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2;
    const speed = 40 + Math.random() * 130;
    game.particles.push({
      x, y,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed - 60,
      born: performance.now(),
      color: colors[i % colors.length],
      size: 2.5 + Math.random() * 3.5,
    });
  }
}

export function finishScene(clearedIt) {
  game.running = false;
  game.finished = true;
  if (clearedIt) {
    game.cleared.add(scene().id);
    game.score += Math.ceil(game.timeLeft) * 5;   // time bonus
  }
}

// Stars for the overlay: speed and hints kept decide.
export function starsForScene() {
  if (remaining() > 0) return 0;
  const frac = game.timeLeft / scene().time;
  if (frac > 0.45 && game.hintsLeft === HINTS_PER_SCENE) return 3;
  if (frac > 0.18) return 2;
  return 1;
}

export function tick(dt, now) {
  if (game.running && !game.finished) {
    game.timeLeft -= dt;
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      finishScene(false);
      return 'timeout';
    }
  }
  if (game.hintId && now > game.hintUntil) game.hintId = null;
  game.marks = game.marks.filter((m) => now - m.at < 1100);
  game.particles = game.particles.filter((p) => now - p.born < 850);
  return null;
}
