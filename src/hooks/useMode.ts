export type Mode = "3d" | "static";

/**
 * Decide whether to run the 3D experience. Falls back to a lightweight static
 * layout when WebGL is missing, the visitor prefers reduced motion, or data
 * saver is on. Add ?static or ?3d to the URL to force a mode.
 */
export function detectMode(): Mode {
  if (typeof window === "undefined") return "static";
  const params = new URLSearchParams(window.location.search);
  if (params.has("static")) return "static";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

  let webgl = false;
  try {
    const canvas = document.createElement("canvas");
    webgl = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    webgl = false;
  }

  if (params.has("3d") && webgl) return "3d";
  return !reduceMotion && !saveData && webgl ? "3d" : "static";
}
