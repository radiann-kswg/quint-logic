// 五行 X は相生順: 木 0・火 1・土 2・金 3・水 4。演算はすべて mod 5。
export const WOOD = 0, FIRE = 1, EARTH = 2, METAL = 3, WATER = 4;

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
export function prevail(a, b) { return relation(a, b) % 2 ? b : a; }
export function succumb(a, b) { return relation(a, b) % 2 ? a : b; }
