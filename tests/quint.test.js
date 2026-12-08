import { deepEqual, equal, throws } from 'node:assert/strict';
import { test } from 'node:test';
import {
  EARTH, FIRE, METAL, WATER, WOOD, FALSE, UNKNOWN, INCONSISTENT, KNOWN, TRUE,
  add, generate, generatedBy, max, min, mirror, multiply, overcome, overcomeBy, prevail, relation, succumb,
  and, andLukasiewicz, andWeak, divide, implies, impliesGodel, impliesLukasiewicz, impliesSugihara, inverse, median, nand, negate,
  nor, not, or, orLukasiewicz, orWeak, subtract, xnor, xor,
} from '@radiann-kswg/quint-logic';

const states = [0, 1, 2, 3, 4];
const table = op => states.map(a => states.map(b => op(a, b)));

test('names follow the generating order', () => {
  deepEqual([WOOD, FIRE, EARTH, METAL, WATER], states);
});

test('Ferreira names are the same values (ff uu ii kk tt)', () => {
  deepEqual([FALSE, UNKNOWN, INCONSISTENT, KNOWN, TRUE], states);
  equal(not(TRUE), FALSE);
  equal(not(INCONSISTENT), INCONSISTENT);
  equal(and(KNOWN, UNKNOWN), UNKNOWN);
  equal(andWeak(INCONSISTENT, FALSE), INCONSISTENT);
});

test('unary tables (25 cases)', () => {
  deepEqual(states.map(generate), [1, 2, 3, 4, 0]);
  deepEqual(states.map(overcome), [2, 3, 4, 0, 1]);
  deepEqual(states.map(overcomeBy), [3, 4, 0, 1, 2]);
  deepEqual(states.map(generatedBy), [4, 0, 1, 2, 3]);
  deepEqual(states.map(mirror), [4, 3, 2, 1, 0]);
});

test('binary tables (175 cases)', () => {
  deepEqual(table(add), [
    [0, 1, 2, 3, 4], [1, 2, 3, 4, 0], [2, 3, 4, 0, 1], [3, 4, 0, 1, 2], [4, 0, 1, 2, 3],
  ]);
  deepEqual(table(relation), [
    [0, 1, 2, 3, 4], [4, 0, 1, 2, 3], [3, 4, 0, 1, 2], [2, 3, 4, 0, 1], [1, 2, 3, 4, 0],
  ]);
  deepEqual(table(multiply), [
    [0, 0, 0, 0, 0], [0, 1, 2, 3, 4], [0, 2, 4, 1, 3], [0, 3, 1, 4, 2], [0, 4, 3, 2, 1],
  ]);
  deepEqual(table(min), [
    [0, 0, 0, 0, 0], [0, 1, 1, 1, 1], [0, 1, 2, 2, 2], [0, 1, 2, 3, 3], [0, 1, 2, 3, 4],
  ]);
  deepEqual(table(max), [
    [0, 1, 2, 3, 4], [1, 1, 2, 3, 4], [2, 2, 2, 3, 4], [3, 3, 3, 3, 4], [4, 4, 4, 4, 4],
  ]);
  deepEqual(table(prevail), [
    [0, 1, 0, 3, 0], [1, 1, 2, 1, 4], [0, 2, 2, 3, 2], [3, 1, 3, 3, 4], [0, 4, 2, 4, 4],
  ]);
  deepEqual(table(succumb), [
    [0, 0, 2, 0, 4], [0, 1, 1, 3, 1], [2, 1, 2, 2, 4], [0, 3, 2, 3, 3], [4, 1, 4, 3, 4],
  ]);
});

test('prevail and succumb follow generating and overcoming', () => {
  deepEqual([prevail(WOOD, EARTH), prevail(WOOD, METAL), prevail(WOOD, FIRE), prevail(WOOD, WATER)],
    [WOOD, METAL, FIRE, WOOD]); // 木剋土、金剋木、木生火、水生木
  for (const a of states) {
    equal(prevail(a, a), a);
    equal(prevail(a, overcome(a)), a);
    equal(prevail(a, generate(a)), generate(a));
    for (const b of states) {
      equal(prevail(a, b), prevail(b, a));
      deepEqual([prevail(a, b), succumb(a, b)].sort(), [a, b].sort());
      equal(prevail(a, succumb(a, b)), a);                               // 吸収律
      equal(succumb(a, prevail(a, b)), a);
      equal(mirror(prevail(a, b)), succumb(mirror(a), mirror(b)));       // 鏡映は勝と負を入れ替える
      equal(generate(prevail(a, b)), prevail(generate(a), generate(b))); // 巡りをずらしても同じ
    }
  }
  equal(prevail(prevail(WOOD, FIRE), EARTH), EARTH);                     // 結合律は成り立たない
  equal(prevail(WOOD, prevail(FIRE, EARTH)), WOOD);
});

// BiQuinaryDecimalistStructure docs/ARCHITECTURE.md「五行・陰陽の論理演算」の性質
test('five-phase identities', () => {
  // 木生火・火生土・土生金・金生水・水生木、木剋土・土剋水・水剋火・火剋金・金剋木
  deepEqual([relation(WOOD, FIRE), relation(WATER, WOOD)], [1, 1]);
  deepEqual([relation(WOOD, EARTH), relation(METAL, WOOD), relation(WOOD, METAL)], [2, 2, 3]);
  for (const a of states) {
    equal(generatedBy(generate(a)), a);
    equal(overcomeBy(overcome(a)), a);
    equal(mirror(mirror(a)), a);
    equal(relation(a, generate(a)), 1);
    equal(relation(a, overcome(a)), 2);
    equal(multiply(2, generate(a)), overcome(multiply(2, a))); // 2倍は相生の巡りを相剋の巡りへ写す
    for (const b of states) {
      equal(relation(a, b), generate(add(b, mirror(a))));       // 関係 = 鏡映して足し、1進める
      equal(add(a, relation(a, b)), b);
      equal(mirror(min(a, b)), max(mirror(a), mirror(b)));      // ド・モルガン則
      const t = relation(b, a), t4 = multiply(multiply(t, t), multiply(t, t));
      equal(relation(t4, 1), Number(a === b));                  // 指示関数 1-(a-b)^4
    }
  }
});

test('four directions and the centre', () => {
  // 東 木・南 火・中央 土・西 金・北 水。README「5 つの値の読み方（解釈の一例）」の記述。
  const [east, south, centre, west, north] = [WOOD, FIRE, EARTH, METAL, WATER];
  deepEqual(states.filter(x => mirror(x) === x), [centre]);
  deepEqual(states.map(x => mirror(x) - centre), states.map(x => centre - x));
  deepEqual([east, south, centre, west, north].map(generate), [south, centre, west, north, east]);
  equal(overcome(west), east);
  equal(overcome(north), south);
  equal(overcome(south), west);
  deepEqual([south, west, east, north].map(x => relation(centre, x)), [4, 1, 3, 2]);
  deepEqual([east, south, west, north].map(x => prevail(centre, x)), [east, centre, west, centre]);
  for (let d = 0; d < 10; d += 1) equal(9 - d, 5 * (1 - Math.floor(d / 5)) + mirror(d % 5));
});

test('rejects anything other than the integers 0 to 4', () => {
  for (const input of [undefined, null, true, -1, 5, 1.5, '1', NaN, Infinity, 1n, {}, [1]]) {
    for (const op of [generate, overcome, overcomeBy, generatedBy, mirror]) {
      throws(() => op(input), RangeError);
    }
    for (const op of [add, relation, multiply, min, max, prevail, succumb]) {
      throws(() => op(0, input), RangeError);
      throws(() => op(input, 0), RangeError);
    }
  }
  deepEqual([add(-0, -0), min(-0, 0), multiply(-0, 3)], [0, 0, 0]);
  // 勝・負は引数のどちらかを返す。-0 を渡しても、返すのは 0（deepEqual は 0 と -0 を区別する）
  deepEqual([prevail(-0, 0), prevail(-0, 2), prevail(2, -0), succumb(0, -0), succumb(-0, 1), succumb(3, -0)], [0, 0, 0, 0, 0, 0]);
});

// 以下の表は docs/OPERATIONS.md の表と同じもの（行が a、列が b）。実装とは別に定義から作った
const chainTables = {
  nand: [nand, [[4, 4, 4, 4, 4], [4, 3, 3, 3, 3], [4, 3, 2, 2, 2], [4, 3, 2, 1, 1], [4, 3, 2, 1, 0]]],
  nor: [nor, [[4, 3, 2, 1, 0], [3, 3, 2, 1, 0], [2, 2, 2, 1, 0], [1, 1, 1, 1, 0], [0, 0, 0, 0, 0]]],
  xor: [xor, [[0, 1, 2, 3, 4], [1, 1, 2, 3, 3], [2, 2, 2, 2, 2], [3, 3, 2, 1, 1], [4, 3, 2, 1, 0]]],
  xnor: [xnor, [[4, 3, 2, 1, 0], [3, 3, 2, 1, 1], [2, 2, 2, 2, 2], [1, 1, 2, 3, 3], [0, 1, 2, 3, 4]]],
  implies: [implies, [[4, 4, 4, 4, 4], [3, 3, 3, 3, 4], [2, 2, 2, 3, 4], [1, 1, 2, 3, 4], [0, 1, 2, 3, 4]]],
  impliesLukasiewicz: [impliesLukasiewicz,
    [[4, 4, 4, 4, 4], [3, 4, 4, 4, 4], [2, 3, 4, 4, 4], [1, 2, 3, 4, 4], [0, 1, 2, 3, 4]]],
  impliesGodel: [impliesGodel, [[4, 4, 4, 4, 4], [0, 4, 4, 4, 4], [0, 1, 4, 4, 4], [0, 1, 2, 4, 4], [0, 1, 2, 3, 4]]],
  impliesSugihara: [impliesSugihara, [[4, 4, 4, 4, 4], [0, 3, 3, 3, 4], [0, 1, 2, 3, 4], [0, 1, 1, 3, 4], [0, 0, 0, 0, 4]]],
  andLukasiewicz: [andLukasiewicz,
    [[0, 0, 0, 0, 0], [0, 0, 0, 0, 1], [0, 0, 0, 1, 2], [0, 0, 1, 2, 3], [0, 1, 2, 3, 4]]],
  orLukasiewicz: [orLukasiewicz, [[0, 1, 2, 3, 4], [1, 2, 3, 4, 4], [2, 3, 4, 4, 4], [3, 4, 4, 4, 4], [4, 4, 4, 4, 4]]],
  andWeak: [andWeak, [[0, 0, 2, 0, 0], [0, 1, 2, 1, 1], [2, 2, 2, 2, 2], [0, 1, 2, 3, 3], [0, 1, 2, 3, 4]]],
  orWeak: [orWeak, [[0, 1, 2, 3, 4], [1, 1, 2, 3, 4], [2, 2, 2, 2, 2], [3, 3, 2, 3, 4], [4, 4, 2, 4, 4]]],
  subtract: [subtract, [[0, 4, 3, 2, 1], [1, 0, 4, 3, 2], [2, 1, 0, 4, 3], [3, 2, 1, 0, 4], [4, 3, 2, 1, 0]]],
};

test('tables of the chain logic and subtract (325 cases)', () => {
  for (const [name, [op, expected]] of Object.entries(chainTables)) deepEqual(table(op), expected, name);
});

test('not, and, or are mirror, min, max', () => {
  equal(not, mirror);
  equal(and, min);
  equal(or, max);
});

test('chain logic identities', () => {
  for (const a of states) {
    for (const b of states) {
      equal(nand(a, b), or(not(a), not(b)));                              // ド・モルガン則
      equal(nor(a, b), and(not(a), not(b)));
      equal(xor(a, b), and(or(a, b), nand(a, b)));
      equal(xnor(a, b), not(xor(a, b)));
      equal(implies(a, b), or(not(a), b));
      equal(or(a, b), impliesLukasiewicz(impliesLukasiewicz(a, b), b));   // Ł: a ∨ b = (a → b) → b
      equal(andLukasiewicz(a, b), not(impliesLukasiewicz(a, not(b))));
      equal(orLukasiewicz(a, b), impliesLukasiewicz(not(a), b));
      equal(not(andWeak(a, b)), orWeak(not(a), not(b)));
      equal(and(a, b), median(a, b, WOOD));
      equal(or(a, b), median(a, b, WATER));
      for (const c of states) {
        equal(and(a, or(b, c)), or(and(a, b), and(a, c)));                // 分配律
        equal(and(and(a, b), c), and(a, and(b, c)));                      // 結合律
        equal(andLukasiewicz(a, b) <= c, a <= impliesLukasiewicz(b, c));  // 随伴
        equal(and(a, b) <= c, a <= impliesGodel(b, c));
        equal(median(a, b, c), [a, b, c].sort()[1]);
        equal(not(median(a, b, c)), median(not(a), not(b), not(c)));
      }
    }
  }
});

// Fussner・Galatos (2019) 例 2.6〜2.8: 整数の上の Sugihara モノイドの、−2〜2 の 5 要素の部分代数
test('impliesSugihara is the implication of the 5-element Sugihara chain', () => {
  const z = x => x - 2;                                                    // 値 x に当たる整数
  const fusion = (x, y) => (Math.abs(x) === Math.abs(y) ? Math.min(x, y) : Math.abs(x) < Math.abs(y) ? y : x);
  const arrow = (x, y) => (x <= y ? Math.max(-x, y) : Math.min(-x, y));
  for (const a of states) {
    equal(z(not(a)) + z(a), 0);
    for (const b of states) {
      equal(z(impliesSugihara(a, b)), arrow(z(a), z(b)));
      equal(impliesSugihara(a, b) >= EARTH, a <= b);                       // 指定値（単位元 0 以上）は a ≤ b のときだけ
      for (const c of states) equal(fusion(z(a), z(b)) <= z(c), z(a) <= arrow(z(b), z(c))); // 随伴
    }
    equal(fusion(z(a), 0), z(a));                                          // 単位元は 0（値 2）
  }
});

test('wood, earth and water alone behave as false, null and true of trit-logic', () => {
  const three = [WATER, EARTH, WOOD]; // true, null, false
  const sub = op => three.map(a => three.map(b => op(a, b)));
  deepEqual(three.map(not), [WOOD, EARTH, WATER]);
  deepEqual(sub(and), [[4, 2, 0], [2, 2, 0], [0, 0, 0]]);
  deepEqual(sub(or), [[4, 4, 4], [4, 2, 2], [4, 2, 0]]);
  deepEqual(sub(xor), [[0, 2, 4], [2, 2, 2], [4, 2, 0]]);
  deepEqual(sub(implies), [[4, 2, 0], [4, 2, 2], [4, 4, 4]]);
  deepEqual(sub(impliesLukasiewicz), [[4, 2, 0], [4, 4, 2], [4, 4, 4]]);
  deepEqual(sub(impliesGodel), [[4, 2, 0], [4, 4, 0], [4, 4, 4]]);
  deepEqual(sub(impliesSugihara), [[4, 0, 0], [4, 2, 0], [4, 4, 4]]);     // trit-logic の impliesRM3
  deepEqual(sub(andWeak), [[4, 2, 0], [2, 2, 2], [0, 2, 0]]);
});

// U. Ferreira, "A five-valued logic and a system", JCS&T 4(3), 2004, fig 2。表は論文の並び uu kk ff tt ii。
test('reproduces the connectives of Ferreira (2004)', () => {
  const [uu, kk, ff, tt, ii] = [FIRE, METAL, WOOD, WATER, EARTH];
  const paper = [uu, kk, ff, tt, ii];
  const tableOf = op => paper.map(a => paper.map(b => op(a, b)));
  deepEqual(paper.map(not), [kk, uu, tt, ff, ii]);
  deepEqual(tableOf(and), [
    [uu, uu, ff, uu, uu], [uu, kk, ff, kk, ii], [ff, ff, ff, ff, ff], [uu, kk, ff, tt, ii], [uu, ii, ff, ii, ii],
  ]);
  deepEqual(tableOf(or), [
    [uu, kk, uu, tt, ii], [kk, kk, kk, tt, kk], [uu, kk, ff, tt, ii], [tt, tt, tt, tt, tt], [ii, kk, ii, tt, ii],
  ]);
  deepEqual(tableOf(andWeak), [
    [uu, uu, ff, uu, ii], [uu, kk, ff, kk, ii], [ff, ff, ff, ff, ii], [uu, kk, ff, tt, ii], [ii, ii, ii, ii, ii],
  ]);
  deepEqual(tableOf(orWeak), [
    [uu, kk, uu, tt, ii], [kk, kk, kk, tt, ii], [uu, kk, ff, tt, ii], [tt, tt, tt, tt, ii], [ii, ii, ii, ii, ii],
  ]);
});

test('field operations: every phase except wood has an inverse', () => {
  deepEqual(states.map(negate), [0, 4, 3, 2, 1]);
  deepEqual([1, 2, 3, 4].map(inverse), [1, 3, 2, 4]);
  deepEqual(states.map(a => [1, 2, 3, 4].map(b => divide(a, b))), [
    [0, 0, 0, 0], [1, 3, 2, 4], [2, 1, 4, 3], [3, 4, 1, 2], [4, 2, 3, 1],
  ]);
  throws(() => inverse(WOOD), RangeError);
  throws(() => inverse(-0), RangeError);
  for (const a of states) {
    throws(() => divide(a, WOOD), RangeError);
    equal(add(a, negate(a)), 0);
    for (const b of states) {
      equal(subtract(a, b), add(a, negate(b)));
      equal(subtract(a, b), relation(b, a));
      equal(negate(relation(a, b)), relation(b, a));       // 反数は関係の向きを入れ替える
      if (b !== 0) {
        equal(multiply(b, inverse(b)), 1);
        equal(multiply(divide(a, b), b), a);
      }
    }
  }
});

// docs/OPERATIONS.md「5 つの値だからこそ」の記述
test('facts that need five values', () => {
  const turn = x => add(multiply(2, x), 3);                // 土を動かさない四半回転
  deepEqual(states.map(turn), [3, 0, 2, 4, 1]);            // 木→金→水→火→木、土→土
  for (const a of states) {
    equal(turn(turn(a)), mirror(a));                       // 2 回で鏡映
    equal(subtract(turn(a), EARTH), multiply(2, subtract(a, EARTH))); // 土を 0 と数えると 2 倍
    for (const b of states) {
      const steps = Math.min(relation(a, b), relation(b, a)); // 輪の上の距離
      const square = multiply(relation(a, b), relation(a, b));
      equal(steps, [0, 1, 2, 2, 1][relation(a, b)]);       // 0 比和、1 相生の組、2 相剋の組
      equal(square, [0, 1, 4][steps]);                     // 関係の 2 乗でも同じ区別になる
      equal(Math.min(relation(turn(a), turn(b)), relation(turn(b), turn(a))), [0, 2, 1][steps]); // 相生と相剋が入れ替わる
    }
  }
  // 勝は総当たり: どの行もちょうど 2 つに勝ち、2 つに負ける（値の数が奇数のときだけ作れる）
  for (const a of states) equal(states.filter(b => b !== a && prevail(a, b) === a).length, 2);
});

test('the added functions reject anything other than the integers 0 to 4', () => {
  const binary = [...Object.values(chainTables).map(([op]) => op), divide];
  for (const input of [undefined, null, true, -1, 5, 1.5, '1', NaN, Infinity, 1n, {}, [1]]) {
    for (const op of [negate, inverse]) throws(() => op(input), RangeError);
    for (const op of binary) {
      throws(() => op(1, input), RangeError);
      throws(() => op(input, 1), RangeError);
    }
    for (const args of [[input, 1, 1], [1, input, 1], [1, 1, input]]) throws(() => median(...args), RangeError);
  }
  deepEqual([xor(-0, -0), implies(4, -0), impliesGodel(4, -0), andWeak(-0, 1), subtract(-0, -0), negate(-0), median(-0, -0, -0)],
    [0, 0, 0, 0, 0, 0, 0]);
});

// Post の定理: 相生と小から、1 入力の関数 5^5 = 3125 個がすべて作れる
test('generate and min build every unary function', () => {
  const closure = (unary, binary) => {
    const seen = new Map([[states.join(''), states]]);
    const queue = [states];
    const add = f => { const key = f.join(''); if (!seen.has(key)) { seen.set(key, f); queue.push(f); } };
    while (queue.length) {
      const f = queue.pop();
      add(f.map(unary));
      for (const g of [...seen.values()]) add(f.map((x, i) => binary(x, g[i])));
    }
    return seen.size;
  };
  equal(closure(generate, min), 5 ** 5);
  equal(closure(generate, prevail), 5); // 輪を回すことしかできない
  equal(closure(not, and), 4);
});
