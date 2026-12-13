import * as THREE from "three";
import type { Project } from "../data/content";

const W = 1024;
const H = 640;
const HUES = [38, 24, 46, 12, 32, 52];

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lh: number, maxLines: number) {
  const words = text.split(" ");
  let line = "";
  let lines = 0;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, y + lines * lh);
      line = w;
      lines++;
      if (lines >= maxLines) return;
    } else line = test;
  }
  if (line && lines < maxLines) ctx.fillText(line, x, y + lines * lh);
}

/** Paints a project card onto a canvas so the 3D scene needs no fonts or image files. */
export function makeCardTexture(project: Project, index: number, anisotropy: number) {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const hue = HUES[index % HUES.length];

  const draw = (img?: HTMLImageElement) => {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, `hsl(${hue} 55% 14%)`);
    bg.addColorStop(1, `hsl(${(hue + 60) % 360} 50% 7%)`);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    if (img) {
      const r = Math.max(W / img.width, H / img.height);
      ctx.globalAlpha = 0.95;
      ctx.drawImage(img, (W - img.width * r) / 2, (H - img.height * r) / 2, img.width * r, img.height * r);
      ctx.globalAlpha = 1;
      const shade = ctx.createLinearGradient(0, H * 0.35, 0, H);
      shade.addColorStop(0, "rgba(7,8,11,0)");
      shade.addColorStop(1, "rgba(7,8,11,0.92)");
      ctx.fillStyle = shade;
      ctx.fillRect(0, 0, W, H);
    } else {
      // decorative glow + grid
      const glow = ctx.createRadialGradient(W * 0.78, H * 0.2, 10, W * 0.78, H * 0.2, 420);
      glow.addColorStop(0, `hsl(${hue} 80% 60% / 0.35)`);
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(255,255,255,0.05)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= W; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y <= H; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
    }

    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.font = "600 30px Outfit, system-ui, sans-serif";
    ctx.fillText(String(index + 1).padStart(2, "0"), 64, 92);

    if (project.sample) {
      ctx.font = "600 24px Outfit, system-ui, sans-serif";
      const label = "SAMPLE";
      const tw = ctx.measureText(label).width;
      ctx.fillStyle = "rgba(255,255,255,0.1)";
      ctx.beginPath();
      ctx.roundRect(W - 64 - tw - 36, 56, tw + 36, 50, 25);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.fillText(label, W - 64 - tw - 18, 90);
    }

    ctx.fillStyle = "#ffffff";
    ctx.font = "600 64px Outfit, system-ui, sans-serif";
    wrap(ctx, project.title, 64, H - 190, W - 128, 70, 2);

    ctx.font = "400 28px Outfit, system-ui, sans-serif";
    ctx.fillStyle = `hsl(${hue} 80% 75%)`;
    ctx.fillText(project.tags.join("  ·  "), 64, H - 56);
  };

  draw();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;

  // Redraw once the web font is ready so the text uses Outfit.
  document.fonts?.ready.then(() => {
    draw();
    texture.needsUpdate = true;
  });

  if (project.image) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      draw(img);
      texture.needsUpdate = true;
    };
    img.src = project.image;
  }
  return texture;
}
