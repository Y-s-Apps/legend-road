# 選手の顔・髪モデルの検査（face-spec/BRIEF.md §2・§3-2）：
#   python3 tests/face_check.py [モデルフォルダ]
#   1) player.glb・player_hi.glb・追加画像の大きさと、メッシュごとの三角形数（§2 の上限）
#   2) 骨 17 本の名前・親子・位置と、main の GLB（git show main:public/models/player.glb）とのずれ（3mm 未満）
#   3) モーフの名前（face_b〜face_l と顔立ちの face_eu・face_af）と髪のメッシュの名前（hair_<id>）
#   4) looks.js の HAIR_STYLES・FACES の id が GLB とそろっているか、既存の id が残っているか
#   5) ORIGIN などの出やすさ配列の長さと、日本人（jp）選手の同じ顔の偏り（最大 25% 以下）
import os, sys, json, struct, subprocess, re
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
MDIR = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'public', 'models')

ok_all = True
def check(name, cond, info=''):
    global ok_all
    print(('OK   ' if cond else 'NG   ') + name + (f'  ({info})' if info else ''))
    ok_all &= bool(cond)

def parse_glb(raw):
    magic, ver, length = struct.unpack_from('<4sII', raw, 0)
    assert magic == b'glTF' and ver == 2
    jlen, jtyp = struct.unpack_from('<I4s', raw, 12)
    assert jtyp == b'JSON'
    gltf = json.loads(raw[20:20 + jlen].decode('utf-8'))
    boff = 20 + jlen
    blen, btyp = struct.unpack_from('<I4s', raw, boff)
    bin_ = raw[boff + 8:boff + 8 + blen]
    return gltf, bin_

def joints_of(gltf):
    nodes = gltf['nodes']
    skin = gltf['skins'][0]
    j_idx = skin['joints']
    parent = {}
    for pi, n in enumerate(nodes):
        for ci in n.get('children', []):
            parent[ci] = pi
    pos = {}
    def world_t(ni):
        t = np.array(nodes[ni].get('translation', [0.0, 0.0, 0.0]), dtype=np.float64)
        p = parent.get(ni)
        return t + world_t(p) if p in j_idx else t
    names = []
    par_name = {}
    for ji in j_idx:
        nm = nodes[ji]['name']
        names.append(nm)
        pos[nm] = world_t(ji)
        pi = parent.get(ji)
        par_name[nm] = nodes[pi]['name'] if pi in j_idx else None
    return names, par_name, pos

def meshes_of(gltf):
    out = {}
    accs = gltf['accessors']
    for m in gltf['meshes']:
        prim = m['primitives'][0]
        tris = accs[prim['indices']]['count'] // 3
        verts = accs[prim['attributes']['POSITION']]['count']
        tnames = m.get('extras', {}).get('targetNames', [])
        out[m['name']] = dict(tris=tris, verts=verts, morphs=tnames)
    return out

# 1. main の GLB を取得
main_raw = subprocess.check_output(['git', 'show', 'main:public/models/player.glb'], cwd=ROOT)
g_main, _ = parse_glb(main_raw)
bnames_main, bpar_main, bpos_main = joints_of(g_main)
main_files = set(subprocess.check_output(['git', 'ls-tree', '--name-only', 'main:public/models'], cwd=ROOT).decode().split())

p_game = os.path.join(MDIR, 'player.glb')
p_hi = os.path.join(MDIR, 'player_hi.glb')
sz_game = os.path.getsize(p_game)
sz_hi = os.path.getsize(p_hi)

g_game, _ = parse_glb(open(p_game, 'rb').read())
g_hi, _ = parse_glb(open(p_hi, 'rb').read())
m_game = meshes_of(g_game)
m_hi = meshes_of(g_hi)

print('=== メッシュ三角形数 ===')
for tag, md in (('player.glb', m_game), ('player_hi.glb', m_hi)):
    print(f'[{tag}]')
    for k, v in md.items():
        print(f'  {k:16s}: {v["tris"]:6d} tris ({v["verts"]:5d} verts)')

# ファイルサイズ上限：player.glb 1,200KB・player_hi.glb 2,200KB（2026-12-18 にパーツのモーフ 14 で +95KB・+110KB。前は 1,100KB・2,000KB）。それより前：player.glb 1,100KB = 1,126,400B（2026-12-18 に 1,000KB から。顔立ちのモーフで残り 0.8KB になり、頭の形を少し変えるだけで髪の頂点の数がゆれて越えたため）/ player_hi.glb 2,000KB = 2,048,000B
check('player.glb <= 1,200 KB', sz_game <= 1200 * 1024, f'{sz_game / 1024:.1f} KB / {sz_game} B')
check('player_hi.glb <= 2,200 KB', sz_hi <= 2200 * 1024, f'{sz_hi / 1024:.1f} KB / {sz_hi} B')

added_imgs = [f for f in sorted(os.listdir(MDIR)) if f.endswith('.png') and f not in main_files]
added_sz = sum(os.path.getsize(os.path.join(MDIR, f)) for f in added_imgs)
check('追加した画像の合計 <= 400 KB', added_sz <= 400 * 1024, f'{added_sz / 1024:.1f} KB: {added_imgs}')

# 三角形数の上限
hairs_game = {k: v['tris'] for k, v in m_game.items() if k.startswith('hair_')}
hairs_hi = {k: v['tris'] for k, v in m_hi.items() if k.startswith('hair_')}
max_hg = max(hairs_game.values())
max_hh = max(hairs_hi.values())
tot_game = m_game['body']['tris'] + m_game['eyes']['tris'] + max_hg
tot_hi = m_hi['body']['tris'] + m_hi['eyes']['tris'] + max_hh

check('試合用 1人ぶん <= 8,800 三角形', tot_game <= 8800, f'{tot_game} = body {m_game["body"]["tris"]} + eyes {m_game["eyes"]["tris"]} + hair {max_hg}')
check('アップ用 1人ぶん <= 21,500 三角形', tot_hi <= 21500, f'{tot_hi} = body {m_hi["body"]["tris"]} + eyes {m_hi["eyes"]["tris"]} + hair {max_hh}')
check('body_lod1 <= 2,984 三角形（増やさない）', 'body_lod1' in m_game and m_game['body_lod1']['tris'] <= 2984, f'{m_game.get("body_lod1", {}).get("tris")}')
check('試合用の髪 1つ <= 1,000 三角形', all(v <= 1000 for v in hairs_game.values()), f'最大 {max_hg}')
check('アップ用の髪 1つ <= 4,000 三角形', all(v <= 4000 for v in hairs_hi.values()), f'最大 {max_hh}')

# 2. 骨の名前・つながり・位置（main とのずれ < 3mm）
for tag, gltf in (('player.glb', g_game), ('player_hi.glb', g_hi)):
    bn, bp, bpos = joints_of(gltf)
    check(f'{tag}：骨 17 本の名前と順番・親子が main と一致', bn == bnames_main and bp == bpar_main, f'{len(bn)} bones')
    diffs = {b: float(np.linalg.norm(bpos[b] - bpos_main[b]) * 1000) for b in bnames_main}
    mx_b = max(diffs, key=diffs.get)
    check(f'{tag}：関節位置の main からのずれ < 3mm', diffs[mx_b] < 3.0, f'最大 {mx_b} = {diffs[mx_b]:.4f} mm')

# 3 & 4 & 5. looks.js との整合性と配列長・日本人選手の顔分布を node で検査
node_script = """
import fs from 'fs';
import { HAIR_STYLES, HAIR_COLORS, FACES, SKINS, RACES, EYE_COLORS, PARTS, originOf, randomLook, faceMix } from './src/three/looks.js';
const src = fs.readFileSync('./src/three/looks.js', 'utf8');
const players = JSON.parse(fs.readFileSync('./src/data/players.json', 'utf8'));

function lookOf(id, d) {
  let x = 2166136261;
  for (const ch of String(id)) x = Math.imul(x ^ ch.codePointAt(0), 16777619);
  x >>>= 0;
  const r = () => ((x = (Math.imul(x, 1664525) + 1013904223) >>> 0) / 4294967296);
  return randomLook(r, {}, d ? originOf(d) || 'jp' : null);
}

// ORIGIN をソースから抽出して各配列長も検査
const mOrig = src.match(/const ORIGIN = \\{([\\s\\S]*?)\\n\\};/);
const origLens = {};
for (const line of (mOrig ? mOrig[1].trim().split('\\n') : [])) {
  const km = line.match(/^\\s*(\\w+):/);
  if (!km) continue;
  const k = km[1];
  const sm = line.match(/skin:\\s*\\[([^\\]]+)\\]/);
  const fm = line.match(/face:\\s*\\[([^\\]]+)\\]/);
  const hm = line.match(/hair:\\s*\\[([^\\]]+)\\]/);
  const rm = line.match(/race:\\s*\\[([^\\]]+)\\]/);
  origLens[k] = {
    skin: sm ? sm[1].split(',').length : -1,
    face: fm ? fm[1].split(',').length : -1,
    hair: hm ? hm[1].split(',').length : -1,
    race: rm ? rm[1].split(',').length : RACES.length,
  };
}
const stylePicks = [...src.matchAll(/pick\\(HAIR_STYLES,([^)]+)\\)/g)].map(m => [...m[1].matchAll(/\\[([^\\]]+)\\]/g)].map(a => a[1].split(',').length)).flat();
const facePicks = [...src.matchAll(/pick\\(FACES,\\s*\\[([^\\]]+)\\]\\)/g)].map(m => m[1].split(',').length);

const raceEye = [...src.matchAll(/(\\w+):\\s*\\[([^\\]]+)\\]/g)].filter(m => /RACE_EYE/.test(src.slice(Math.max(0, m.index - 400), m.index))).length;
const jpCounts = {}, allCounts = {}, styleCounts = {}, raceCounts = {};
let jpRaced = 0, morphOk = true;
let jpTotal = 0;
for (const p of players) {
  const org = originOf(p) || 'jp';
  const lk = lookOf(p.id, p);
  allCounts[lk.faceShape] = (allCounts[lk.faceShape] || 0) + 1;
  raceCounts[lk.race || 'as'] = (raceCounts[lk.race || 'as'] || 0) + 1;
  for (const k of Object.keys(faceMix(lk))) if (!FACES.some(f => f.id === k) && !RACES.some(r => k in r.mix) && !PARTS.some(p => p.id === k)) morphOk = false;
  styleCounts[lk.hairStyle] = (styleCounts[lk.hairStyle] || 0) + 1;
  if (org === 'jp') {
    jpTotal++;
    jpCounts[lk.faceShape] = (jpCounts[lk.faceShape] || 0) + 1;
    if (lk.race && lk.race !== 'as') jpRaced++;
  }
}
console.log(JSON.stringify({
  hairIds: HAIR_STYLES.map(x => x.id),
  hairNames: HAIR_STYLES.map(x => x.name),
  faceIds: FACES.map(x => x.id),
  partIds: PARTS.map(x => x.id),
  faceNames: FACES.map(x => x.name),
  counts: { styles: HAIR_STYLES.length, colors: HAIR_COLORS.length, faces: FACES.length, skins: SKINS.length },
  origLens, stylePicks, facePicks,
  raceMorphs: [...new Set(RACES.flatMap(r => Object.keys(r.mix)))], raceIds: RACES.map(r => r.id), raceUiNames: RACES.filter(r => r.ui !== false).map(r => r.name), eyeCount: EYE_COLORS.length,
  raceCounts, jpRaced, morphOk,
  jpTotal, jpCounts, allCounts, styleCounts,
}));
"""
info = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', node_script], cwd=ROOT).decode('utf-8'))

old_hairs = {'short', 'volume', 'fade', 'twoblock', 'mash', 'curly', 'mohawk', 'buzz'}
old_faces = {'a', 'b', 'c', 'd', 'e', 'f'}
check('既存の髪型 8 id がすべて残っている', old_hairs.issubset(set(info['hairIds'])), ','.join(info['hairIds']))
check('既存の顔 6 id がすべて残っている', old_faces.issubset(set(info['faceIds'])), ','.join(info['faceIds']))
check('髪型が 10 種類（fringe・center を含む）', len(info['hairIds']) == 10 and {'fringe', 'center'}.issubset(set(info['hairIds'])), ','.join(info['hairIds']))
check('顔が 12 種類（a〜l）', info['faceIds'] == list('abcdefghijkl'), ','.join(info['faceIds']))
check('顔の名前がすべて 6 文字以内', all(len(n) <= 6 for n in info['faceNames']), ', '.join(info['faceNames']))
check('髪型のボタン文字が 7 文字以内', all(len(n) <= 7 for n in info['hairNames']), ', '.join(info['hairNames']))

want_hair_meshes = sorted(['hair_' + h for h in info['hairIds'] if h != 'buzz'])
check('player.glb の髪メッシュ名が looks.js と一致', sorted(hairs_game.keys()) == want_hair_meshes, ','.join(sorted(hairs_game.keys())))
check('player_hi.glb の髪メッシュ名が looks.js と一致', sorted(hairs_hi.keys()) == want_hair_meshes, ','.join(sorted(hairs_hi.keys())))

want_morphs = ['face_' + f for f in info['faceIds'] if f != 'a'] + ['face_' + r for r in info['raceMorphs']] + ['face_' + p for p in info['partIds']]      # ＋パーツ（2026-12-18。faces.py の PARTS）      # 顔のパターン b〜l ＋ 顔立ち（RACES の mix の鍵：eu・af）
for tag, md, targets in (('player.glb', m_game, ('body', 'body_lod1', 'eyes')), ('player_hi.glb', m_hi, ('body', 'eyes'))):
    for t in targets:
        check(f'{tag} {t} のモーフ名が looks.js と一致', md[t]['morphs'] == want_morphs, f'{len(md[t]["morphs"])} morphs')

c = info['counts']
orig_ok = len(info['origLens']) == 9 and all(v['skin'] == c['skins'] and v['face'] == c['faces'] and v['hair'] == c['colors'] and v['race'] == len(info['raceIds']) for v in info['origLens'].values())
check('ORIGIN 9区分の配列長が選択肢の数と一致', orig_ok, json.dumps(info['origLens']))
check('randomLook の髪型・顔の配列長が選択肢の数と一致', all(x == c['styles'] for x in info['stylePicks']) and all(x == c['faces'] for x in info['facePicks']), f'hair={info["stylePicks"]}, face={info["facePicks"]}')

jp_max_face = max(info['jpCounts'], key=info['jpCounts'].get)
jp_max_pct = info['jpCounts'][jp_max_face] / info['jpTotal'] * 100
all_max_face = max(info['allCounts'], key=info['allCounts'].get)
all_max_pct = info['allCounts'][all_max_face] / 731 * 100
check('日本人（jp）選手の最大顔シェア <= 25%', jp_max_pct <= 25.0, f'jp最大 {jp_max_face}={jp_max_pct:.1f}% ({info["jpCounts"][jp_max_face]}/{info["jpTotal"]}), 全731人最大 {all_max_face}={all_max_pct:.1f}%')
print('  jp顔内訳:', {k: f"{info['jpCounts'].get(k, 0)} ({info['jpCounts'].get(k, 0)/info['jpTotal']*100:.1f}%)" for k in info['faceIds']})
print('  全選手髪型内訳:', info['styleCounts'])

# 6. 顔立ち（RACES）：モーフ face_eu・face_af、選手作成のボタン、出身ごとの出方
check('顔立ちのモーフが eu・af', info['raceMorphs'] == ['eu', 'af'], ','.join(info['raceMorphs']))
check('選手作成の顔立ちが 4 つで名前が 6 文字以内', len(info['raceUiNames']) == 4 and all(len(n) <= 6 for n in info['raceUiNames']), ', '.join(info['raceUiNames']))
check('日本生まれ（jp）の選手はすべてアジアの顔立ち', info['jpRaced'] == 0, f"アジア以外 {info['jpRaced']} 人")
check('faceMix の重みの鍵がすべてモーフにある', info['morphOk'])
print('  顔立ちの内訳（731人）:', info['raceCounts'])

print('ALL OK' if ok_all else 'SOME CHECKS FAILED')
sys.exit(0 if ok_all else 1)
