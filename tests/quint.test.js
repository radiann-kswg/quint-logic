import { deepEqual, equal, throws } from 'node:assert/strict';
import { test } from 'node:test';
import {
  EARTH, FIRE, METAL, WATER, WOOD,
  add, generate, generatedBy, max, min, mirror, multiply, overcome, overcomeBy, prevail, relation, succumb,
} from '@radiann-kswg/quint-logic';

const states = [0, 1, 2, 3, 4];
const table = op => states.map(a => states.map(b => op(a, b)));

test('names follow the generating order', () => {
  deepEqual([WOOD, FIRE, EARTH, METAL, WATER], states);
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
});
