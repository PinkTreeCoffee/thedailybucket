// Swipe left or right (or press the arrow keys) to move sideways.
function onSwipe(left, right) {
  let x = 0, y = 0, live = false;
  addEventListener('touchstart', e => {
    const t = e.touches[0], box = e.target.closest('.scroll, .carousel');
    // Leave the screen edges to the browser's own back swipe, and wide tables to their own scrolling.
    live = e.touches.length === 1 && t.clientX > 24 && t.clientX < innerWidth - 24 && !(box && box.scrollWidth > box.clientWidth + 1);
    x = t.clientX; y = t.clientY;
  }, { passive: true });
  addEventListener('touchend', e => {
    if (!live) return;
    live = false;
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) < 60 || Math.abs(dx) < 2 * Math.abs(dy)) return;
    dx < 0 ? left() : right();
  }, { passive: true });
  addEventListener('keydown', e => {
    if (e.target.closest('input, select, textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'ArrowRight') left();
    if (e.key === 'ArrowLeft') right();
  });
}
