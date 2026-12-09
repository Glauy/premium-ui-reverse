(() => {
  const panel = document.querySelector("[data-panel]");
  const rows = [...document.querySelectorAll("[data-row]")];
  if (!panel || !rows.length) return;
  let active = 0;
  const setActive = (index) => {
    active = Math.max(0, Math.min(rows.length - 1, index));
    rows.forEach((row, i) => row.classList.toggle("is-active", i === active));
  };
  const nearest = () => {
    const bounds = panel.getBoundingClientRect();
    const line = bounds.top + bounds.height * 0.44;
    let best = 0;
    let bestD = Infinity;
    rows.forEach((row, i) => {
      const r = row.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - line);
      if (d < bestD) { bestD = d; best = i; }
    });
    return best;
  };
  let ticking = false;
  panel.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      setActive(nearest());
      ticking = false;
    });
  }, { passive: true });
  rows.forEach((row, i) => {
    row.addEventListener("pointerenter", () => setActive(i));
    row.addEventListener("focusin", () => setActive(i));
    row.addEventListener("pointerleave", () => setActive(nearest()));
    row.addEventListener("focusout", () => setActive(nearest()));
  });
  setActive(0);
})();
