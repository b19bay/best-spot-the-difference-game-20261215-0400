// input.js — mouse clicks on either panel and a keyboard ring cursor
// (arrows move, Tab swaps panel, Enter marks, H spends a hint).

import { PANEL_W, PANEL_H } from './paint.js';
import { game } from './state.js';

function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

export function initInput(els, handlers) {
  const bind = (canvas, panel) => {
    canvas.addEventListener('pointerdown', (event) => {
      const { x, y } = panelPoint(canvas, event);
      game.cursor = { x, y, panel, visible: false };
      handlers.onMark(x, y);
    });
  };
  bind(els.panelLeft, 0);
  bind(els.panelRight, 1);

  els.hintBtn.addEventListener('click', handlers.onHint);
  document.getElementById('restartBtn').addEventListener('click', handlers.onRestart);
  els.overlayBtn.addEventListener('click', handlers.onOverlay);

  window.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 42 : 16;
    const c = game.cursor;
    switch (event.key) {
      case 'ArrowLeft': c.x = Math.max(8, c.x - step); c.visible = true; break;
      case 'ArrowRight': c.x = Math.min(PANEL_W - 8, c.x + step); c.visible = true; break;
      case 'ArrowUp': c.y = Math.max(8, c.y - step); c.visible = true; break;
      case 'ArrowDown': c.y = Math.min(PANEL_H - 8, c.y + step); c.visible = true; break;
      case 'Tab': c.panel = c.panel === 0 ? 1 : 0; c.visible = true; break;
      case 'Enter':
      case ' ':
        if (c.visible) handlers.onMark(c.x, c.y);
        break;
      case 'h':
      case 'H': handlers.onHint(); break;
      default: return;
    }
    event.preventDefault();
  });
}
