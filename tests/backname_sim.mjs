// 背中の名前を画面なしで確かめる（node tests/backname_sim.mjs）
// - カナ → ローマ字、架空の名前・新人の名前の読みの表がそろっているか
// - 731人の背中：公式の英語表記の姓、英字だけ・14文字まで、同じクラブで重ならない（頭文字も同じ 2人だけは重なる）
// - エディット（まとめて架空・名前を直す・背中の表記を入れる）、新人、カップ戦の仮名クラブ、自分の選手
import fs from 'node:fs';
import { kanaToRoma, backFromName, backOfMe, cleanBack, clubBacks, FAM_ROMA, GIV_ROMA, FOREIGN_ROMA } from '../src/backname.js';
import { editPlayers, fictName, FICT_NAMES } from '../src/edit.js';
import { ROOKIE_NAMES } from '../src/career/season.js';
import { setData, applyWorld, rookie, D } from '../src/career/data.js';

const players = JSON.parse(fs.readFileSync(new URL('../src/data/players.json', import.meta.url)));
const clubs = JSON.parse(fs.readFileSync(new URL('../src/data/clubs.json', import.meta.url)));
const cup = JSON.parse(fs.readFileSync(new URL('../src/data/cup_clubs.json', import.meta.url)));
let bad = 0;
const ok = (c, msg) => { if (!c) { bad++; console.log('NG', msg); } };
const OKB = /^[A-Z][A-Z .'-]{0,14}$/;

// 1. カナ → ローマ字（J リーグの表記と同じ：長音なし・ン＋b/m/p は M）
const KANA = { ホンマ: 'HOMMA', センバ: 'SEMBA', カンバヤシ: 'KAMBAYASHI', サトウ: 'SATO', オオノ: 'ONO', ユウキ: 'YUKI', ハットリ: 'HATTORI', イッペイ: 'IPPEI', ジュンペイ: 'JUMPEI',
  ケンイチ: 'KENICHI', マッチ: 'MATCHI', シュンスケ: 'SHUNSUKE', リョウ: 'RYO', さとう: 'SATO', ふじい: 'FUJII', コウヘイ: 'KOHEI', ヴィエイラ: 'VIEIRA', シンノスケ: 'SHINNOSUKE' };
for (const [k, v] of Object.entries(KANA)) ok(kanaToRoma(k) === v, `kana ${k} → ${kanaToRoma(k)}（${v}）`);
ok(kanaToRoma('山田') === null, 'kana 漢字は null');

// 2. 読みの表：架空の名前（edit.js）と新人（season.js）の名字・名・外国籍の名がぜんぶある
const F = FICT_NAMES();
for (const x of [...F.FAM, ...ROOKIE_NAMES.FAM]) ok(OKB.test(FAM_ROMA[x] || ''), `名字の読みがない ${x}`);
for (const x of [...F.GIV, ...ROOKIE_NAMES.GIV]) ok(/^[A-Z][a-z]+$/.test(GIV_ROMA[x] || ''), `名の読みがない ${x}`);
for (const x of [...F.KF, ...F.KL]) ok(OKB.test(FOREIGN_ROMA[x] || ''), `外国籍の読みがない ${x}`);

// 3. 実名：公式の英語表記の姓・英字だけ・15文字まで・同じクラブで重ならない
// 実際のユニフォームが決まりとちがう選手（scripts/build_data.py の BACK_FIX と同じ）
const FIXED = { 'ftokyo-18': 'KENTO' };
const real = editPlayers(players, { fictPlayers: false, fictClubs: false, noBack: false, clubs: {}, players: {} });
for (const [id, b] of Object.entries(FIXED)) ok(real.find((p) => p.id === id)?.back === b, `決まりとちがう背中 ${id} が ${b} でない`);
const dupOf = (list) => { const m = new Map(), d = []; for (const p of list) { const k = `${p.club}|${p.back}`; if (m.has(k)) d.push([m.get(k), p]); else m.set(k, p); } return d; };
for (const p of real) {
  ok(OKB.test(p.back.replace(/^[A-Z]\./, '')), `背中の形 ${p.id} ${p.name} 「${p.back}」`);
  ok(p.back.length <= 15, `長い ${p.id} ${p.back}`);
  const words = p.en.split(' ').filter((w) => /^[A-Z][A-Z'.-]*$/.test(w));
  if (!FIXED[p.id]) ok(words.join(' ').endsWith(p.back0) || words.join(' ') === p.back0, `公式の表記と合わない ${p.id} ${p.en} → ${p.back0}`);
}
const dReal = dupOf(real);
console.log(`実名 ${real.length}人：背中 ${new Set(real.map((p) => p.back)).size} 種類、いちばん長い ${Math.max(...real.map((p) => p.back.length))} 文字、頭文字つき ${real.filter((p) => /^[A-Z]\./.test(p.back)).length}人`);
for (const [a, b] of dReal) console.log(`  重なり（頭文字も同じ）：${a.club} #${a.num} ${a.en}「${a.back}」・#${b.num} ${b.en}「${b.back}」`);
ok(dReal.length <= 1 && real.find((p) => /DUKE/.test(p.en)).ini === 'M', `実名の重なりが多い ${dReal.length}`);
console.log('  頭文字つき：' + real.filter((p) => /^[A-Z]\./.test(p.back)).map((p) => `${p.club} #${p.num} ${p.back}`).join('、'));
console.log('  決まりとちがう背中：' + real.filter((p) => FIXED[p.id]).map((p) => `${p.club} #${p.num} ${p.name}（${p.en}）→ ${p.back}`).join('、'));
console.log('  短くした長い名前：' + real.filter((p) => !FIXED[p.id] && p.en.split(' ').filter((w) => /^[A-Z][A-Z'.-]*$/.test(w)).join(' ') !== p.back0).map((p) => `${p.en} → ${p.back0}`).join('、'));

// 4. まとめて架空：全員に背中、重なりは頭文字
const fict = editPlayers(players, { fictPlayers: true, fictClubs: false, clubs: {}, players: {} });
for (const p of fict) ok(OKB.test(p.back.replace(/^[A-Z]\./, '')), `架空の背中 ${p.id} ${p.name} 「${p.back}」`);
console.log(`まとめて架空：背中なし ${fict.filter((p) => !p.back).length}人、重なり ${dupOf(fict).length}（例：${fict.slice(0, 3).map((p) => `${p.name}→${p.back}`).join('、')}）`);

// 5. エディットで直した名前・背中の表記
const p0 = players[0], p1 = players[1];
const ed = editPlayers(players.filter((p) => p.club === p0.club), { players: { [p0.id]: { name: 'ホンマ タロウ' }, [p1.id]: { name: '佐野 一郎' } } });
ok(ed.find((p) => p.id === p0.id).back === 'HOMMA', `カナに直した名前 ${ed.find((p) => p.id === p0.id).back}`);
ok(ed.find((p) => p.id === p1.id).back === '', '読めない漢字は空');
const ed2 = editPlayers(players.filter((p) => p.club === p0.club), { players: { [p1.id]: { name: '佐野 一郎', back: 'sano' } } });
ok(ed2.find((p) => p.id === p1.id).back === 'SANO', '入れた背中の表記');
ok(cleanBack('ｙａｍａｄａ　ｔ') === 'YAMADA T', `全角 → 半角 ${cleanBack('ｙａｍａｄａ　ｔ')}`);

// 6. 新人（ゲームの中の名前）・移籍で同じクラブに同じ姓
setData({ clubs, players, cup });
const rk = [];
for (let i = 0; i < 60; i++) rk.push({ id: `n-${i}`, c: clubs[i % 20].id, n: 60 + (i % 30), nm: `${ROOKIE_NAMES.FAM[(i * 13) % ROOKIE_NAMES.FAM.length]} ${ROOKIE_NAMES.GIV[(i * 7 + (i / 40 | 0) * 3) % ROOKIE_NAMES.GIV.length]}`, p: 'CB', f: 'R', a: 18, h: 180, o: 55, t: 70, at: [], y: 2027 });
applyWorld({ p: {}, add: rk });
const rks = D.players.filter((p) => p.id.startsWith('n-'));
ok(rks.every((p) => OKB.test(p.back.replace(/^[A-Z]\./, ''))), '新人の背中');
console.log(`新人 60人（1クラブ 3人）：背中なし ${rks.filter((p) => !p.back).length}、頭文字つき ${rks.filter((p) => /^[A-Z]\./.test(p.back)).length}、クラブの中の重なり ${dupOf(D.players).length}（例：${rks.slice(0, 3).map((p) => `${p.name}→${p.back}`).join('、')}）`);
ok(dupOf(D.players).length <= 3, 'クラブの中の重なりが多い');
ok(rookie({ id: 'o', club: 'kobe', name: '佐藤 大輝', attrs: {} }).back0 === 'SATO', '古い形の新人');

// 7. 自分の選手・カップ戦の仮名クラブ
ok(backOfMe({ last: '山田', first: '太郎', back: '' }) === 'YAMADA', '自分：表の名字');
ok(backOfMe({ last: 'ほんま', first: 'たろう' }) === 'HOMMA', '自分：ひらがな');
ok(backOfMe({ last: '佐野', first: '一郎', back: 'sano' }) === 'SANO', '自分：入れた表記');
const { liveSetup } = await import('../src/career/live.js');
ok(typeof liveSetup === 'function', 'live.js');
const syn = clubBacks(cup.slice(0, 5).flatMap((c) => Array.from({ length: 18 }, (_, i) => { const b = backFromName(fictName(`${c.id}-${i + 1}`)); return { club: c.id, num: i + 1, back0: b.back, ini: b.ini }; })));
ok(syn.every((p) => OKB.test(p.back.replace(/^[A-Z]\./, ''))), 'カップ戦の仮名クラブの背中');

console.log(bad ? `NG ${bad}` : 'ALL OK');
process.exit(bad ? 1 : 0);
