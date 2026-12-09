(() => {
  const stage = document.querySelector("[data-stage]");
  const rail = document.querySelector("[data-rail]");
  if (!stage || !rail) return;
  const originals = [...rail.children];
  for (let pass = 0; pass < 3; pass += 1) {
    originals.forEach((node) => {
      const clone = node.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      rail.appendChild(clone);
    });
  }
  let item = 0;
  let gap = 0;
  let moduleW = 0;
  let offset = 0;
  let speed = 38;
  let dragging = false;
  let startX = 0;
  let startOffset = 0;
  let moved = false;
  let last = 0;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const label = document.querySelector("[data-live-label]");

  const measure = () => {
    const first = rail.children[0];
    if (!first) return;
    item = first.offsetWidth;
    gap = parseFloat(getComputedStyle(rail).columnGap || getComputedStyle(rail).gap) || 0;
    moduleW = (item + gap) * originals.length || 1200;
    if (!offset) offset = -moduleW * 0.04;
  };
  const render = () => {
    rail.style.transform = `translate3d(calc(-50% + ${offset.toFixed(2)}px), -50%, 0) rotate(-22deg)`;
  };
  const wrap = () => {
    while (offset <= -moduleW) offset += moduleW;
    while (offset > 0) offset -= moduleW;
  };
  const frame = (now) => {
    if (!last) last = now;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!dragging && !reduced.matches) {
      offset -= speed * dt;
      wrap();
      render();
    }
    requestAnimationFrame(frame);
  };

  stage.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = false;
    startX = e.clientX;
    startOffset = offset;
    stage.classList.add("is-dragging");
  });
  stage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (!moved) {
      if (Math.abs(dx) < 4) return;
      moved = true;
    }
    if (e.cancelable) e.preventDefault();
    offset = startOffset + dx;
    wrap();
    render();
  });
  const end = () => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove("is-dragging");
    if (moved && label) label.textContent = "rail stirred";
  };
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", end);
  stage.addEventListener("pointerleave", end);
  window.addEventListener("resize", () => { measure(); wrap(); render(); });
  measure();
  render();
  requestAnimationFrame(frame);
})();
