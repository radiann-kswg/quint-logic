// 値は 0〜4 の 5 つの整数。名前は読み方の一例で、どれも同じ値の定数。
// 五行の名前（相生順）: 木 0・火 1・土 2・金 3・水 4。輪と体の演算は mod 5。
export const WOOD = 0, FIRE = 1, EARTH = 2, METAL = 3, WATER = 4;
// 先行する五値論理の名前（Ferreira 2004 の ff・uu・ii・kk・tt）。
export const FALSE = WOOD, UNKNOWN = FIRE, INCONSISTENT = EARTH, KNOWN = METAL, TRUE = WATER;

function quint(value) {
  if (!Number.isInteger(value) || value < 0 || value > 4) {
    throw new RangeError('Expected an integer from 0 (wood) to 4 (water)');
  }
  return value + 0; // -0 を 0 にそろえる
}
// 相生: x が生む行
export function generate(x) { return (quint(x) + 1) % 5; }
// 相剋: x が剋す行
export function overcome(x) { return (quint(x) + 2) % 5; }
// x を剋す行
export function overcomeBy(x) { return (quint(x) + 3) % 5; }
// x を生む行
export function generatedBy(x) { return (quint(x) + 4) % 5; }
// 鏡映: 土を軸に木と水、火と金を入れ替える
export function mirror(x) { return 4 - quint(x); }
// 和
export function add(a, b) { return (quint(a) + quint(b)) % 5; }
// 関係 b - a: 0 比和、1 a が b を生む、2 a が b を剋す、3 b が a を剋す、4 b が a を生む
export function relation(a, b) { return (quint(b) - quint(a) + 5) % 5; }
// 積
export function multiply(a, b) { return (quint(a) * quint(b)) % 5; }
// 小・大: 数値の順序 0<1<2<3<4 によるもので、五行上の意味は持たない
export function min(a, b) { return Math.min(quint(a), quint(b)); }
export function max(a, b) { return Math.max(quint(a), quint(b)); }
// 勝・負: 五行の関係で決まる選択。相剋の組では剋す側、相生の組では生じられる側が勝つ。比和はその行
export function prevail(a, b) { return quint(relation(a, b) % 2 ? b : a); } // 選んだ引数の -0 を 0 にそろえる
export function succumb(a, b) { return quint(relation(a, b) % 2 ? a : b); }

// 一列の論理: 数の並び 木<火<土<金<水 を偽から真への段階として読む Kleene 流の演算。
// not・and・or は mirror・min・max の別名。表の正本は docs/OPERATIONS.md。
export { mirror as not, min as and, max as or };
export function nand(a, b) { return 4 - min(a, b); }
export function nor(a, b) { return 4 - max(a, b); }
export function xor(a, b) {
  const x = quint(a), y = quint(b);
  return Math.max(Math.min(x, 4 - y), Math.min(4 - x, y));
}
export function xnor(a, b) { return 4 - xor(a, b); }
export function implies(a, b) { return Math.max(4 - quint(a), quint(b)); }
// Łukasiewicz (Ł5): 含意、強い連言 ⊗、強い選言 ⊕。⊕ は 4 で止まる足し算
export function impliesLukasiewicz(a, b) { return Math.min(4, 4 - quint(a) + quint(b)); }
export function andLukasiewicz(a, b) { return Math.max(0, quint(a) + quint(b) - 4); }
export function orLukasiewicz(a, b) { return Math.min(4, quint(a) + quint(b)); }
// Gödel (G5)
export function impliesGodel(a, b) {
  const x = quint(a), y = quint(b);
  return x <= y ? 4 : y;
}
// Sugihara の 5 要素の鎖（−2〜2 を 0〜4 と数える）。RM の含意
export function impliesSugihara(a, b) {
  const x = quint(a), y = quint(b);
  return x <= y ? Math.max(4 - x, y) : Math.min(4 - x, y);
}
// 弱い AND・OR: 真ん中の土が 1 つでもあれば土（Bochvar の形。Ferreira 2004 の認識的な ∧・∨）
export function andWeak(a, b) {
  const x = quint(a), y = quint(b);
  return x === 2 || y === 2 ? 2 : Math.min(x, y);
}
export function orWeak(a, b) {
  const x = quint(a), y = quint(b);
  return x === 2 || y === 2 ? 2 : Math.max(x, y);
}
// 3 つの値の真ん中
export function median(a, b, c) { return [quint(a), quint(b), quint(c)].sort()[1]; }

// 5 が素数だからこその演算: mod 5 は体になり、0 以外の値に逆数がある
export function negate(x) { return (5 - quint(x)) % 5; }
export function subtract(a, b) { return (quint(a) - quint(b) + 5) % 5; }
export function inverse(x) {
  if (quint(x) === 0) throw new RangeError('0 (wood) has no inverse');
  return [0, 1, 3, 2, 4][x];
}
export function divide(a, b) { return (quint(a) * inverse(b)) % 5; }
