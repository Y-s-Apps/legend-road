// 指の動きの絵（動く SVG）。練習の説明・試合のチュートリアル・操作方法のページで共通（もとは src/practice/common/hud.js）
// kind：tap・double・hold（長押し）・swipe・curve・fast・flick・stick
const FINGER = '<circle r="5" fill="#c8ff2e" stroke="#0e1524" stroke-width="1.5"/>';
const PATHS = {
  swipe: ['M10 38 Q22 30 38 10', 1.4], curve: ['M12 40 C2 20 28 12 38 8', 1.5], fast: ['M10 38 Q22 30 38 10', 0.45], flick: ['M18 32 L32 18', 0.32],
};
export function gicon(kind, cls = 'gi') {
  const svg = (inner) => `<svg class="${cls}" width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">${inner}</svg>`;
  if (kind === 'tap' || kind === 'double') {
    const ring = (b) => `<circle cx="24" cy="24" r="6" fill="none" stroke="#c8ff2e" stroke-width="2"><animate attributeName="r" values="6;18" dur="1.2s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.2s" begin="${b}s" repeatCount="indefinite"/></circle>`;
    return svg(`${ring(0)}${kind === 'double' ? ring(0.22) : ''}<g transform="translate(24 24)">${FINGER}</g>`);
  }
  if (kind === 'hold') {   // 長押し：指のまわりの輪が 0.4 秒で一周する
    return svg(`<circle cx="24" cy="24" r="13" fill="none" stroke="rgba(200,255,46,0.25)" stroke-width="3"/><circle cx="24" cy="24" r="13" fill="none" stroke="#c8ff2e" stroke-width="3" stroke-linecap="round" stroke-dasharray="82 82" transform="rotate(-90 24 24)"><animate attributeName="stroke-dashoffset" values="82;0;0" keyTimes="0;0.45;1" dur="1.6s" repeatCount="indefinite"/></circle><g transform="translate(24 24)">${FINGER}</g>`);
  }
  if (kind === 'stick') {
    return svg(`<circle cx="24" cy="24" r="16" fill="rgba(7,11,20,0.4)" stroke="rgba(242,245,250,0.5)" stroke-width="2"/><g>${FINGER.replace('r="5"', 'r="7"')}<animateMotion dur="2.4s" repeatCount="indefinite" path="M24 24 L24 13 L35 24 L24 35 L13 24 L24 24"/></g>`);
  }
  const [d, dur] = PATHS[kind] || PATHS.swipe, hold = kind === 'flick' ? 1.1 : kind === 'fast' ? 0.9 : 0.5, tot = dur + hold;
  const kt = `0;${(dur / tot).toFixed(3)};1`;
  return svg(`<path d="${d}" fill="none" stroke="rgba(200,255,46,0.45)" stroke-width="3" stroke-linecap="round"${kind === 'fast' ? ' stroke-dasharray="3 4"' : ''}/>
    <g>${FINGER}<animateMotion dur="${tot.toFixed(2)}s" repeatCount="indefinite" path="${d}" keyPoints="0;1;1" keyTimes="${kt}" calcMode="linear"/><animate attributeName="opacity" values="1;1;0" keyTimes="${kt}" dur="${tot.toFixed(2)}s" repeatCount="indefinite"/></g>`);
}
