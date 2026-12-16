// 3Dの描画を受け持つ。画質の自動調整、画面サイズ、表示していないときの停止
import * as THREE from 'three';
import { settings } from '../settings.js';
import { setAniso } from './util.js';
import { appSize } from '../viewport.js';

const LEVELS = { high: { dpr: 2, shadow: true }, mid: { dpr: 1.5, shadow: true }, low: { dpr: 1, shadow: false } };

export class Stage {
  constructor(canvas) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    setAniso(Math.min(8, this.renderer.capabilities.getMaxAnisotropy()));
    this.scene = null; this.camera = null; this.update = null;
    this.level = settings.get('quality') === 'auto' ? 'high' : settings.get('quality');
    this.fps = 0; this._frames = []; this._autoChecked = 0;
    this.apply();
    addEventListener('resize', () => this.resize());
    settings.onChange((k, v) => { if (k === 'quality') { this.level = v === 'auto' ? 'high' : v; this._autoChecked = 0; this.apply(); } });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) this._last = performance.now(); });
    this._last = performance.now();
    this.renderer.setAnimationLoop((t) => this.tick(t));
  }
  apply() {
    const L = LEVELS[this.level];
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, L.dpr));
    if (this.renderer.shadowMap.enabled !== L.shadow) {
      this.renderer.shadowMap.enabled = L.shadow;
      this.scene?.traverse((m) => { if (m.material) m.material.needsUpdate = true; });
    }
    this.resize();
  }
  resize() {
    const { w, h } = appSize();
    this.renderer.setSize(w, h, false);
    if (this.camera) { this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); }
  }
  show(scene, camera, update) {
    this.scene = scene; this.camera = camera; this.update = update;
    this.scene.traverse((m) => { if (m.material) m.material.needsUpdate = true; });
    this.resize();
  }
  // テスト用：自動の描画を止めて、1コマずつ進める
  frame(dt) { this.update?.(dt, 0); this.resize(); this.renderer.render(this.scene, this.camera); return this.renderer.domElement; }
  clear() { this.scene = null; this.camera = null; this.update = null; }
  tick(t) {
    if (document.hidden || !this.scene || this.paused) return;
    // シートが下から出てくるあいだは描かない（3D と取りあって、シートの動きががくがくするため）。開いているあいだは2コマに1回
    const sh = this.sheets;
    if (sh && (performance.now() < sh.movingUntil || (sh.open > 0 && (this._skip = !this._skip)))) return;   // _last はそのまま（次のコマで飛ばした時間も進める）
    const dt = Math.min(0.05, (t - this._last) / 1000); this._last = t;
    this._frames.push(dt); if (this._frames.length > 60) this._frames.shift();
    this.fps = this._frames.length / this._frames.reduce((a, b) => a + b, 0.0001);
    this.update?.(dt, t / 1000);
    this.renderer.render(this.scene, this.camera);
    // 自動のときは、2秒ごとに滑らかさを見て画質を下げる（上げはしない）
    if (settings.get('quality') === 'auto' && this._frames.length === 60 && t - this._autoChecked > 2000) {
      this._autoChecked = t;
      if (this.fps < 40 && this.level !== 'low') { this.level = this.level === 'high' ? 'mid' : 'low'; this._frames = []; this.apply(); }
    }
  }
}
