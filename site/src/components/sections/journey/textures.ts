import * as THREE from 'three';

// Procedural canvas textures — no external image assets available/sourced
// for this build (see IMAGE-ASSETS.md), so material realism comes from
// drawn patterns (brick coursing, paver joints, tile grid, concrete
// speckle) rather than flat color alone.

function makeCanvas(size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  return {canvas, ctx: canvas.getContext('2d')!};
}

function finish(canvas: HTMLCanvasElement, repeatX: number, repeatY: number) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createConcreteTexture(base = '#C9C2B4', repeat = 2) {
  const {canvas, ctx} = makeCanvas(128);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 900; i++) {
    const shade = Math.random() > 0.5 ? '#00000012' : '#FFFFFF14';
    ctx.fillStyle = shade;
    ctx.fillRect(Math.random() * 128, Math.random() * 128, Math.random() * 2 + 0.5, Math.random() * 2 + 0.5);
  }
  return finish(canvas, repeat, repeat);
}

export function createBrickTexture(brick = '#9C4A34', mortar = '#D8D2C2', repeat = 4) {
  const {canvas, ctx} = makeCanvas(128);
  ctx.fillStyle = mortar;
  ctx.fillRect(0, 0, 128, 128);
  const rows = 8;
  const rowH = 128 / rows;
  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 0 ? 0 : 16;
    for (let x = -16; x < 128 + 16; x += 32) {
      ctx.fillStyle = brick;
      const shade = 1 - Math.random() * 0.12;
      ctx.fillStyle = shadeColor(brick, shade);
      ctx.fillRect(x + offset + 1, r * rowH + 1, 30, rowH - 2);
    }
  }
  return finish(canvas, repeat, repeat * 1.4);
}

export function createPaverTexture(paver = '#B7AE9C', mortar = '#8A8070', repeat = 6) {
  const {canvas, ctx} = makeCanvas(128);
  ctx.fillStyle = mortar;
  ctx.fillRect(0, 0, 128, 128);
  const cell = 32;
  for (let y = 0; y < 128; y += cell) {
    for (let x = 0; x < 128; x += cell) {
      ctx.fillStyle = shadeColor(paver, 1 - Math.random() * 0.1);
      ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
    }
  }
  return finish(canvas, repeat, repeat);
}

export function createTileTexture(tile = '#EFE7D6', grout = '#C9BFA8', repeat = 4) {
  const {canvas, ctx} = makeCanvas(128);
  ctx.fillStyle = grout;
  ctx.fillRect(0, 0, 128, 128);
  const cell = 62;
  for (let y = 0; y < 128; y += cell + 2) {
    for (let x = 0; x < 128; x += cell + 2) {
      ctx.fillStyle = tile;
      ctx.fillRect(x, y, cell, cell);
    }
  }
  return finish(canvas, repeat, repeat);
}

function shadeColor(hex: string, factor: number) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 0xff) * factor)));
  const g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 0xff) * factor)));
  const b = Math.min(255, Math.max(0, Math.round((n & 0xff) * factor)));
  return `rgb(${r},${g},${b})`;
}
