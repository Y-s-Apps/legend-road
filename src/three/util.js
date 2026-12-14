import * as THREE from 'three';

// 毎回同じ絵になる乱数（観客や芝のムラを固定するため）
let seed = 12345;
export const reseed = (s) => { seed = s; };
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export const canvas2d = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

let aniso = 1;
export const setAniso = (a) => { aniso = a; };
export function canvasTex(c, repeat) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
