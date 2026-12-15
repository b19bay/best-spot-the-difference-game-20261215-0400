// render.js — draws both panels (scene, found rings, hint pulse, particles,
// keyboard cursor) and keeps the HUD, scene tabs and overlay in sync.

import { PANEL_W, PANEL_H, ring, label } from './paint.js';
import { game, scene, remaining, SCENES, starsForScene } from './state.js';

const els = {};
let ctxLeft = null;
let ctxRight = null;

export function initRender(onPickScene) {
  for (const id of ['panelLeft', 'panelRight', 'sceneTabs', 'sceneLabel', 'sceneName',
    'foundCount', 'leftCount', 'timerFill', 'timerText', 'scoreText', 'streakText',
    'hintBtn', 'hintCount', 'message', 'overlay', 'overlayTitle', 'overlayText',
    'overlayStars', 'overlayBtn']) {
    els[id] = document.getElementById(id);
  }
  ctxLeft = els.panelLeft.getContext('2d');
  ctxRight = els.panelRight.getContext('2d');
  SCENES.forEach((s, i) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'sceneTab';
    tab.textContent = `${i + 1}. ${s.title}`;
    tab.addEventListener('click', () => onPickScene(i));
    els.sceneTabs.appendChild(tab);
  });
  return els;
}

function drawPanel(ctx, altered, now) {
  ctx.save();
  ctx.scale(2, 2);   // backing store is 1120x840, panel space 560x420
  const active = altered ? new Set(scene().diffs.map((d) => d.id)) : new Set();
  scene().paint(ctx, active);

  // rings on every found difference, on BOTH panels
  for (const diff of scene().diffs) {
    if (!game.found.has(diff.id)) continue;
    ring(ctx, diff.x, diff.y, diff.r * 0.82, 'rgba(255,255,255,.95)', 7);
    ring(ctx, diff.x, diff.y, diff.r * 0.82, '#37c978', 4);
    const pop = game.marks.find((m) => m.kind === 'found' && m.x === diff.x && m.y === diff.y);
    if (pop) {
      const t = (now - pop.at) / 1100;
      ring(ctx, diff.x, diff.y, diff.r * (0.82 + t * 0.7), `rgba(55,201,120,${1 - t})`, 5);
    }
  }

  // pulsing hint ring
  if (game.hintId) {
    const diff = scene().diffs.find((d) => d.id === game.hintId);
    if (diff) {
      const pulse = 0.72 + Math.sin(now / 130) * 0.16;
      ring(ctx, diff.x, diff.y, diff.r * pulse, 'rgba(255,210,61,.95)', 6);
      ring(ctx, diff.x, diff.y, diff.r * pulse, '#ff8a3d', 3);
    }
  }

  // transient marks: score popups and miss crosses
  for (const mark of game.marks) {
    const t = (now - mark.at) / 1100;
    if (mark.kind === 'miss') {
      const s = 13;
      ctx.strokeStyle = `rgba(255,71,87,${1 - t * 0.6})`;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(mark.x - s, mark.y - s); ctx.lineTo(mark.x + s, mark.y + s);
      ctx.moveTo(mark.x + s, mark.y - s); ctx.lineTo(mark.x - s, mark.y + s);
      ctx.stroke();
    }
    label(ctx, mark.label, mark.x, mark.y - 34 - t * 26, 21,
      mark.kind === 'found' ? '#1d7a44' : '#d81b3a');
  }

  // confetti burst particles (same burst mirrored on both panels)
  for (const p of game.particles) {
    const age = (now - p.born) / 1000;
    const x = p.x + p.vx * age;
    const y = p.y + p.vy * age + 260 * age * age;
    ctx.globalAlpha = Math.max(0, 1 - age / 0.85);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(x, y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // keyboard cursor ring
  if (game.cursor.visible && ((game.cursor.panel === 1) === altered)) {
    ring(ctx, game.cursor.x, game.cursor.y, 26, 'rgba(255,255,255,.9)', 5);
    ring(ctx, game.cursor.x, game.cursor.y, 26, '#22315e', 2.5);
    ctx.fillStyle = '#22315e';
    ctx.beginPath();
    ctx.arc(game.cursor.x, game.cursor.y, 3.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawFrame(now) {
  drawPanel(ctxLeft, false, now);
  drawPanel(ctxRight, true, now);
}

export function syncHud() {
  const s = scene();
  els.sceneLabel.textContent = `Scene ${game.sceneIndex + 1} of ${SCENES.length}`;
  els.sceneName.textContent = s.title;
  els.foundCount.textContent = `${game.found.size} of ${s.diffs.length} found`;
  els.leftCount.textContent = remaining() === 1 ? '1 LEFT' : `${remaining()} LEFT`;
  const secs = Math.ceil(game.timeLeft);
  els.timerText.textContent = `${secs}s`;
  els.timerFill.style.width = `${Math.max(0, (game.timeLeft / s.time) * 100)}%`;
  els.timerFill.classList.toggle('low', game.timeLeft < 20);
  els.scoreText.textContent = String(game.score);
  els.streakText.textContent = game.streak >= 2 ? `streak ×${game.streak} — bonus points!` : '';
  els.hintCount.textContent = `×${game.hintsLeft}`;
  els.hintBtn.disabled = game.hintsLeft <= 0 || game.finished;
  els.message.textContent = game.message;
  [...els.sceneTabs.children].forEach((tab, i) => {
    tab.classList.toggle('active', i === game.sceneIndex);
    tab.classList.toggle('done', game.cleared.has(SCENES[i].id));
  });
}

export function showOverlay() {
  const clearedIt = remaining() === 0;
  const last = game.sceneIndex === SCENES.length - 1;
  if (clearedIt && last) {
    els.overlayTitle.textContent = '★ You beat Double Take!';
    els.overlayText.textContent =
      `All ${SCENES.length} scenes cleared. Final score ${game.score}, best streak ×${game.bestStreak}.`;
    els.overlayBtn.textContent = 'Play again';
  } else if (clearedIt) {
    els.overlayTitle.textContent = 'Scene clear!';
    els.overlayText.textContent =
      `${scene().title} solved with ${Math.ceil(game.timeLeft)}s to spare. Score ${game.score}.`;
    els.overlayBtn.textContent = 'Next scene →';
  } else {
    els.overlayTitle.textContent = 'Time up!';
    els.overlayText.textContent =
      `${remaining()} difference${remaining() === 1 ? '' : 's'} still hiding in ${scene().title}. Score ${game.score}.`;
    els.overlayBtn.textContent = 'Try this scene again';
  }
  const stars = starsForScene();
  els.overlayStars.textContent = clearedIt ? '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars) : '';
  els.overlay.hidden = false;
}

export function hideOverlay() {
  els.overlay.hidden = true;
}

export function shakePanels() {
  for (const canvas of [els.panelLeft, els.panelRight]) {
    canvas.classList.remove('shake');
    void canvas.offsetWidth;
    canvas.classList.add('shake');
  }
}

export { PANEL_W, PANEL_H };
