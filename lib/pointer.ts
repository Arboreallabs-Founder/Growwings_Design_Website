// A tiny shared pointer store. One global listener feeds the custom cursor,
// the WebGL particle field, and magnetic/tilt effects — avoids each component
// attaching its own mousemove handler.

type PointerState = {
  x: number; // px
  y: number; // px
  nx: number; // normalized -1..1 (centre origin)
  ny: number; // normalized -1..1 (centre origin)
  vx: number; // velocity px/frame-ish
  vy: number;
  speed: number; // magnitude of velocity
  down: boolean;
};

export const pointer: PointerState = {
  x: 0,
  y: 0,
  nx: 0,
  ny: 0,
  vx: 0,
  vy: 0,
  speed: 0,
  down: false,
};

let initialised = false;
let lastX = 0;
let lastY = 0;

export function initPointer() {
  if (initialised || typeof window === "undefined") return;
  initialised = true;

  lastX = window.innerWidth / 2;
  lastY = window.innerHeight / 2;
  pointer.x = lastX;
  pointer.y = lastY;

  const onMove = (e: MouseEvent) => {
    pointer.vx = e.clientX - lastX;
    pointer.vy = e.clientY - lastY;
    pointer.speed = Math.hypot(pointer.vx, pointer.vy);
    lastX = e.clientX;
    lastY = e.clientY;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.nx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ny = -((e.clientY / window.innerHeight) * 2 - 1);
  };

  const onDown = () => (pointer.down = true);
  const onUp = () => (pointer.down = false);

  window.addEventListener("mousemove", onMove, { passive: true });
  window.addEventListener("mousedown", onDown, { passive: true });
  window.addEventListener("mouseup", onUp, { passive: true });
}

// Velocity naturally decays toward 0 when the pointer stops moving; call this
// once per animation frame from a single owner (the cursor's rAF loop).
export function decayPointerVelocity(factor = 0.85) {
  pointer.vx *= factor;
  pointer.vy *= factor;
  pointer.speed *= factor;
}
