// 試合エンジンの定数。座標は CLAUDE.md の「座標とルール」と同じ：x 左右（−34〜34）、z 前後（−52.5〜52.5）、y 高さ（m）
// チーム0 は −z へ攻める（自分のクラブはチーム0。ビハインドカメラで奥へ攻める）。チーム1 は +z へ。前後半で入れかえない
export const HX = 34, HZ = 52.5;
export const GOAL_HW = 3.66, GOAL_H = 2.44, POST_R = 0.06;     // ゴールの内寸の半分の幅・高さ、ポストとバーの半径（太さ 12cm）
export const BOX_D = 16.5, BOX_HW = 20.16, SIX_D = 5.5, SIX_HW = 9.16, SPOT = 11, CIRCLE = 9.15;
export const BALL_R = 0.11, G = 9.81;
export const DT = 1 / 30;            // 1コマ（秒）。ボールはその中を SUB 回に分けて動かす
export const SUB = 4;

// ボール：空気の抵抗（ρCdA/2m）、転がりの抵抗（m/s²）、はね返り、曲がり（横の加速＝曲がりの強さ×速さ×CURVE）
export const BALLP = { drag: 0.0133, roll: 1.1, rest: 0.55, skid: 0.85, curve: 0.2, spinDecay: 0.5, postRest: 0.6 };

// 調整のつまみ（tests/match_sim.mjs で仕様書の目標に合わせる）
export const TUNE = {
  reaction: 0.18,      // 反応の遅れ（秒）
  decide: 0.14,        // ボールを持った選手が考えなおす間隔（秒）
  passArrive: 8.0,     // グラウンダーのパスが受け手に着くときの速さ（m/s）
  shootBias: 0.0,      // シュートを選ぶかたむき
  tempo: 1.0,          // 前へ急ぐかたむき（ボール保持の長さ）
  abil: 1.0,           // 1対1・競り合いの能力の効き（仕様書：控えめ。差10の1対1で強い側が6割ほど）
  spread: 0.72,        // 能力の差の効き（60 を中心に）。戦力差6（上位3と下位3）で強い側 53%・分け 27%・負け 21%（tests/match_sim.mjs strength 200）
  homeAdv: 0.035,      // ホームの少しの上乗せ（能力の倍率）
};
