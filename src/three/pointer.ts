/** Normalised mouse / touch position (-1..1), smoothed by the scene. */
export const pointer = { x: 0, y: 0 };

export function trackPointer() {
  const move = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
  };
  window.addEventListener("pointermove", move, { passive: true });
  return () => window.removeEventListener("pointermove", move);
}
