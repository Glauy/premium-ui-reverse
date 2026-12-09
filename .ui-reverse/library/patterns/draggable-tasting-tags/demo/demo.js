(function () {
  'use strict';

  var field = document.getElementById('field');
  var tags = Array.prototype.slice.call(document.querySelectorAll('.tag'));
  var tidy = document.getElementById('tidy');
  var live = document.getElementById('live');
  if (!field || !tags.length) return;

  var states = new Map();
  var edge = 6;

  tags.forEach(function (tag) {
    states.set(tag, {
      x: 0,
      y: 0,
      dragging: false,
      pointerId: null,
      startX: 0,
      startY: 0,
      startDx: 0,
      startDy: 0
    });
    tag.style.setProperty('--dx', '0px');
    tag.style.setProperty('--dy', '0px');
    tag.addEventListener('pointerdown', onDown);
    tag.addEventListener('pointermove', onMove);
    tag.addEventListener('pointerup', onUp);
    tag.addEventListener('pointercancel', onUp);
    tag.addEventListener('keydown', onKey);
  });

  function setPosition(tag, x, y, clamp) {
    tag.style.setProperty('--dx', x + 'px');
    tag.style.setProperty('--dy', y + 'px');
    if (!clamp) return { x: x, y: y };

    var fieldRect = field.getBoundingClientRect();
    var tagRect = tag.getBoundingClientRect();
    var nx = x;
    var ny = y;

    if (tagRect.left < fieldRect.left + edge) nx += fieldRect.left + edge - tagRect.left;
    if (tagRect.right > fieldRect.right - edge) nx -= tagRect.right - (fieldRect.right - edge);
    if (tagRect.top < fieldRect.top + edge) ny += fieldRect.top + edge - tagRect.top;
    if (tagRect.bottom > fieldRect.bottom - edge) ny -= tagRect.bottom - (fieldRect.bottom - edge);

    if (nx !== x || ny !== y) {
      tag.style.setProperty('--dx', nx + 'px');
      tag.style.setProperty('--dy', ny + 'px');
    }
    return { x: nx, y: ny };
  }

  function onDown(event) {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    var tag = event.currentTarget;
    var state = states.get(tag);
    if (!state) return;

    event.preventDefault();
    state.dragging = true;
    state.pointerId = event.pointerId;
    state.startX = event.clientX;
    state.startY = event.clientY;
    state.startDx = state.x;
    state.startDy = state.y;
    tag.classList.add('is-dragging');
    tag.classList.remove('is-settling');
    if (tag.setPointerCapture) tag.setPointerCapture(event.pointerId);
  }

  function onMove(event) {
    var tag = event.currentTarget;
    var state = states.get(tag);
    if (!state || !state.dragging || state.pointerId !== event.pointerId) return;
    event.preventDefault();
    var nextX = state.startDx + (event.clientX - state.startX);
    var nextY = state.startDy + (event.clientY - state.startY);
    var clamped = setPosition(tag, nextX, nextY, true);
    state.x = clamped.x;
    state.y = clamped.y;
  }

  function onUp(event) {
    var tag = event.currentTarget;
    var state = states.get(tag);
    if (!state || !state.dragging || state.pointerId !== event.pointerId) return;
    state.dragging = false;
    state.pointerId = null;
    tag.classList.remove('is-dragging');
    tag.classList.add('is-settling');
    if (tag.releasePointerCapture) {
      try { tag.releasePointerCapture(event.pointerId); } catch (error) { /* released */ }
    }
    window.setTimeout(function () { tag.classList.remove('is-settling'); }, 320);
  }

  function onKey(event) {
    var tag = event.currentTarget;
    var state = states.get(tag);
    if (!state) return;
    var step = event.shiftKey ? 24 : 8;
    var nextX = state.x;
    var nextY = state.y;

    if (event.key === 'ArrowLeft') nextX -= step;
    else if (event.key === 'ArrowRight') nextX += step;
    else if (event.key === 'ArrowUp') nextY -= step;
    else if (event.key === 'ArrowDown') nextY += step;
    else if (event.key === 'Home') {
      event.preventDefault();
      resetTag(tag);
      return;
    } else {
      return;
    }

    event.preventDefault();
    var clamped = setPosition(tag, nextX, nextY, true);
    state.x = clamped.x;
    state.y = clamped.y;
  }

  function resetTag(tag) {
    var state = states.get(tag);
    if (!state) return;
    state.x = 0;
    state.y = 0;
    tag.classList.add('is-settling');
    setPosition(tag, 0, 0, false);
    window.setTimeout(function () { tag.classList.remove('is-settling'); }, 320);
  }

  function clampAll() {
    tags.forEach(function (tag) {
      var state = states.get(tag);
      if (!state || state.dragging) return;
      var clamped = setPosition(tag, state.x, state.y, true);
      state.x = clamped.x;
      state.y = clamped.y;
    });
  }

  if (tidy) {
    tidy.addEventListener('click', function () {
      tags.forEach(resetTag);
      if (live) {
        live.textContent = '桌面已整理好。';
      }
    });
  }

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(clampAll, 120);
  });
})();
