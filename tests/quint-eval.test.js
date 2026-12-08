import { deepEqual, equal, throws } from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { QuintSyntaxError, evaluate, parse, valueTable } from '../skills/quint-logic/scripts/quint-eval.mjs';

const script = fileURLToPath(new URL('../skills/quint-logic/scripts/quint-eval.mjs', import.meta.url));
const run = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });

test('evaluates values, functions and infix operators mod 5', () => {
  equal(evaluate(parse('3 + 2')), 0);
  equal(evaluate(parse('金 + 土')), 0);
  equal(evaluate(parse('Metal * earth')), 1);
  equal(evaluate(parse('1 - 3')), 3);
  equal(evaluate(parse('1 + 2 * 3')), 2);
  equal(evaluate(parse('(1 + 2) * 3')), 4);
  equal(evaluate(parse('4 - 1 - 2')), 1);
  equal(evaluate(parse('generate(水)')), 0);
  equal(evaluate(parse('相剋(木)')), 2);
  equal(evaluate(parse('overcomeBy(木) + generatedBy(木)')), 2);
  equal(evaluate(parse('関係(木, 火)')), 1);
  equal(evaluate(parse('mirror(min(1, 3)) - max(mirror(1), mirror(3))')), 0);
  equal(evaluate(parse('勝(木, 金) + succumb(木, 土)')), 0);
  equal(evaluate(parse('not(true)')), 0);
  equal(evaluate(parse('impliesSugihara(3, 2) + implies(3, 2)')), 3);
  equal(evaluate(parse('and(Known, unknown) + inconsistent + false')), 3);
});

test('enumerates unassigned variables over 0 to 4', () => {
  const { variables, rows } = valueTable('a + b', { a: 3 });
  deepEqual(variables, ['b']);
  deepEqual(rows.map(row => row.result), [3, 4, 0, 1, 2]);
  equal(valueTable('relation(x, y)').rows.length, 25);
  deepEqual(valueTable('1 - (x - c) * (x - c) * (x - c) * (x - c)', { c: 2 }).rows.map(row => row.result), [0, 0, 1, 0, 0]);
});

test('rejects malformed input', () => {
  for (const source of ['', 'a +', '(a', 'a b', 'a ^ b', '5', '12', 'foo(a)', 'add(a)', 'mirror(a, b)', 'constructor(a)']) {
    throws(() => valueTable(source), QuintSyntaxError);
  }
  throws(() => valueTable('a+b+c+d'), QuintSyntaxError);
  equal(valueTable('constructor').rows.length, 5);
});

test('CLI prints a result, a table, JSON and exit codes', () => {
  equal(run('金 + 土').stdout.trim(), '0 木');
  const table = run('a * b', 'b=fire').stdout.trim().split(/\r?\n/);
  deepEqual(table, ['| a | a * b |', '| --- | --- |', '| 0 木 | 0 木 |', '| 1 火 | 1 火 |', '| 2 土 | 2 土 |', '| 3 金 | 3 金 |', '| 4 水 | 4 水 |']);
  deepEqual(JSON.parse(run('generate(a)', 'a=水', '--json').stdout).rows, [{ inputs: { a: 4 }, result: 0 }]);
  equal(run('a +').status, 2);
  equal(run('a', 'a=5').status, 2);
  equal(run('a', '木=1').status, 2);
});

test('evaluates the chain logic and the field operations', () => {
  equal(evaluate(parse('nand(金, 火) + 論理和(木, 土)')), 0);
  equal(evaluate(parse('NOT(火)')), 3);
  equal(evaluate(parse('impliesLukasiewicz(3, 1)')), 2);
  equal(evaluate(parse('median(木, 水, 土)')), 2);
  equal(evaluate(parse('divide(1, 2) - 逆数(金)')), 1);
  equal(evaluate(parse('差(1, 3) + negate(3)')), 0);
  deepEqual(valueTable('divide(1, b)').rows.map(row => row.result), [null, 1, 3, 2, 4]);
  deepEqual(valueTable('xor(a, 水) - 鏡映(a)').rows.map(row => row.result), [0, 0, 0, 0, 0]);
  for (const source of ['nand(a)', 'median(a, b)', 'negate(a, b)', 'EARTH(a)']) {
    throws(() => valueTable(source), QuintSyntaxError);
  }
  equal(run('divide(a, b)', 'a=1').stdout.trim().split(/\r?\n/)[2], '| 0 木 | — |');
  equal(run('inverse(木)').status, 2);
  deepEqual(JSON.parse(run('inverse(a)', 'a=0', '--json').stdout).rows, [{ inputs: { a: 0 }, result: null }]);
});

test('CLI: a closed expression without a value exits with 2 in both formats, and JSON keeps its row', () => {
  const plain = run('divide(1, 0)'), json = run('divide(1, 0)', '--json');
  deepEqual([plain.status, plain.stdout], [2, '']);
  equal(json.status, 2);
  deepEqual(JSON.parse(json.stdout).rows, [{ inputs: {}, result: null }]);
  equal(run('divide(1, a)', 'a=0', '--json').status, 2); // 変数に値を与えて決まった式も同じ
  // 変数が残る表は、値の無いマスがあっても 0。値のある式も 0
  for (const args of [['divide(1, a)'], ['divide(1, a)', '--json'], ['divide(1, 1)'], ['divide(1, 1)', '--json']]) equal(run(...args).status, 0, args.join(' '));
});

test('CLI: a line break in the expression does not break the table', () => {
  equal(run('a\n+ b').stdout.split(/\r?\n/)[0], '| a | b | a + b |');
  equal(JSON.parse(run('a\n+ b', '--json').stdout).expression, 'a\n+ b'); // JSON は入力のまま
});

test('CLI: an expression too long or nested too deep for the stack is an input error', () => {
  const deep = run('('.repeat(15000) + '1' + ')'.repeat(15000));
  deepEqual([deep.status, /too long or nested too deep/.test(deep.stderr)], [2, true]);
  // 長い連鎖は、正しい値か入力エラーのどちらか（スタックあふれを「値が無い」と読まない）
  for (const n of [3000, 4500]) {
    const r = run(Array(n).fill('1').join('+'));
    if (r.status === 0) equal(r.stdout.split(' ')[0], String(n % 5), `${n} terms`);
    else deepEqual([r.status, /too long or nested too deep/.test(r.stderr)], [2, true], `${n} terms`);
  }
});
