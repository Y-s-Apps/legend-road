import { bodyGeometry } from '../../src/three/body.js';
for (const h of ['short','buzz','volume']) {
  const g = bodyGeometry(h), p = g.attributes.position, n = g.attributes.normal, idx = g.index;
  let vol = 0, bad = 0;
  for (let i = 0; i < idx.count; i += 3) {
    const a = idx.getX(i), b = idx.getX(i+1), c = idx.getX(i+2);
    const ax=p.getX(a),ay=p.getY(a),az=p.getZ(a),bx=p.getX(b),by=p.getY(b),bz=p.getZ(b),cx=p.getX(c),cy=p.getY(c),cz=p.getZ(c);
    vol += (ax*(by*cz-bz*cy) - ay*(bx*cz-bz*cx) + az*(bx*cy-by*cx))/6;
  }
  for (let i=0;i<n.count;i++) if (!isFinite(n.getX(i))) bad++;
  let minY=9,maxY=-9; for (let i=0;i<p.count;i++){minY=Math.min(minY,p.getY(i));maxY=Math.max(maxY,p.getY(i));}
  console.log(h, 'verts', p.count, 'tris', idx.count/3, 'volume(m3)', vol.toFixed(4), 'badN', bad, 'y', minY.toFixed(3), maxY.toFixed(3));
}
