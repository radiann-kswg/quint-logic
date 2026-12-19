---
name: quint-logic
description: Five-valued logic on the values 0..4 — the chain logic on 0<1<2<3<4 (NOT / AND / OR / NAND / NOR / XOR / implication in the Kleene, Łukasiewicz, Gödel, Sugihara RM5 and Bochvar five-valued forms), the truth values of Ferreira's five-valued logic (FALSE / UNKNOWN / INCONSISTENT / KNOWN / TRUE), the field operations of GF(5) (add, subtract, negate, multiply, inverse, divide), and, as one example reading, the five phases 木火土金水 (wood, fire, earth, metal, water) with the ring operations 相生 X+1, 相剋 X+2, 関係, 勝, 負. Use when evaluating or explaining 5値論理・五値論理・quint・quinary logic・五値の NAND/NOR/XOR/含意・mod 5 の割り算・五行の演算・相生・相剋・Bi-Quinary の五行側, the example readings of the five values (真偽の度合い / Ferreira の真理値 / 四属性と土用の基底 / 東西南北・中央 / 上下左右・未入力), building operation tables, or writing Python / JavaScript / Unity C# / .NET C# code with the @radiann-kswg/quint-logic npm package, the com.radiann-kswg.quint-logic Unity package or the RadianN.QuintLogic NuGet package.
argument-hint: "[expression] [name=0..4|false..true|木..水|wood..water ...]"
---

# Quint Logic（五値論理）

このプラグインは、0〜4 の 5 つの値の上の論理演算を扱う。同じ 5 つの値を 3 通りに見る。一列（`0<1<2<3<4` の上の NOT・AND・OR・NAND・NOR・XOR・含意）、体（mod 5 の足し算・引き算・掛け算・割り算）、輪（1 を足す向きの輪の上の、相生・相剋・関係・勝・負）の 3 つ。

値と一部の関数には五行（木・火・土・金・水）の名前が付いているが、五行は値の読み方の一例として説明する。主役は五値論理の値と演算で、五行・方位・向きの読み方は「輪の演算と五行の読み方」の節にまとめてある。

一列の論理と、反数・差・逆数・商は、このパッケージで足したもので、表の正本はリポジトリの `docs/OPERATIONS.md`。和・積・小・大・鏡映と輪の演算の定義は [BiQuinaryDecimalistStructure の演算仕様](https://github.com/radiann-kswg/BiQuinaryDecimalistStructure/blob/main/docs/ARCHITECTURE.md)「五行・陰陽の論理演算」に従う。

## 5 つの値

パッケージが定めているのは、0〜4 の値と演算の結果だけ。5 つの値が何を表すかは 1 つに決めていない。次の読み方は、どれも解釈の一例として説明する（trit-logic が `null` の「中庸」「未確定」を解釈の一例として並べるのと同じ扱い）。

| 値 | 偽から真への度合い | 先行する五値論理（Ferreira） | 五行の名前 |
| --- | --- | --- | --- |
| 0 | 確実に偽 | 偽 ff `FALSE` | 木 `WOOD` |
| 1 | おそらく偽 | 未知 uu `UNKNOWN` | 火 `FIRE` |
| 2 | 不明（中立） | 矛盾 ii `INCONSISTENT` | 土 `EARTH` |
| 3 | おそらく真 | 既知 kk `KNOWN` | 金 `METAL` |
| 4 | 確実に真 | 真 tt `TRUE` | 水 `WATER` |

- どの読み方でも: 2 は値の並びの真ん中で、否定 `not`（`mirror`）で動かないのは 2 だけ（trit-logic の `not(null) = null` と同じ形）。2 を 0 として数え直すと `x−2` は −2〜+2 になり、否定は符号の反転になる。
- 0・2・4 だけを使うと、trit-logic の `false`・`null`・`true` と同じ表になる（K₃・Ł₃・G₃・Weak Kleene のどれも）。
- Ferreira（2004）の名前は論文の値の意味を英語にしたもので、論文が定数名を定めているわけではない。割り当ても解釈の一例。

## 一列の論理と体の演算

すべての表は、リポジトリの `docs/OPERATIONS.md` が正本。説明するときは、手元で表を作らず、下の式評価スクリプトで確かめる。

| 関数 | 見方 | 決まり |
| --- | --- | --- |
| `not` `and` `or` | 一列（Kleene の五値版） | `mirror`・`min`・`max` の別名。`4−x`・小さい方・大きい方 |
| `nand` `nor` `xor` `xnor` `implies` | 一列 | `not(and)`・`not(or)`・`and(or(a, b), nand(a, b))`・`not(xor)`・`or(not(a), b)` |
| `impliesLukasiewicz` | Łukasiewicz（Ł₅） | `min(4, 4 − a + b)`。`a ≤ b` なら 4 |
| `andLukasiewicz` `orLukasiewicz` | Ł₅ の強い連言・選言 | `max(0, a + b − 4)`・`min(4, a + b)`。選言は 4 で止まる足し算 |
| `impliesGodel` | Gödel（G₅） | `a ≤ b` なら 4、そうでなければ `b` |
| `impliesSugihara` | 5 要素の Sugihara 鎖（RM₅） | `a ≤ b` なら `or(not(a), b)`、そうでなければ `and(not(a), b)`。指定値は 2 以上 |
| `andWeak` `orWeak` | Bochvar・Weak Kleene の形 | 2 が 1 つでもあれば 2、無ければ小／大 |
| `median` | 3 入力 | 3 つの値の真ん中。3 つめが 0・4 なら `and`・`or` |
| `add` `negate` `subtract` | 体 | `a + b`・`−x`・`a − b`（mod 5）。`subtract(a, b) = relation(b, a)` |
| `multiply` `inverse` `divide` | 体 | `a·b`・`x⁻¹`（1→1、2→3、3→2、4→4）・`a·b⁻¹`。0 の逆数と 0 での割り算は無い |

- 一列の論理では、読み方の一例として 0 が偽、4 が真、その間が 3 段階の中間。値を 0・¼・½・¾・1 と読むと Łukasiewicz の五値論理の式そのもの。信号の向きと強さ（IEEE 1164 の `0` `L` `Z` `H` `1`）に当てる読み方もあるが、借りているのは並びだけで、IEEE 1164 の演算とは表が一致しない。
- `not`・`and`・`or` は交換律・結合律・分配律・ド・モルガンの法則を満たす。3 つ以上の値をまとめるなら `and`・`or`・`median` が向く（勝・負は結合律を満たさない）。
- Ferreira の五値論理（2004）は、ff 0・uu 1・ii 2・kk 3・tt 4 と割り当てると、¬・∧・∨ が `not`・`and`・`or`、もう 1 組の ∧・∨ が `andWeak`・`orWeak` と同じ表になる。論文のほかの否定や含意は入っていない。Belnap の四値に 1 つ足した形の五値論理も入っていない。
- trit-logic の McCarthy・`consensus`・`cycleUp`／`cycleDown`・`is*` に当たる関数は無い（RM₃ の含意は `impliesSugihara`、巡回は `generate`・`generatedBy` がある）。
- 5 つの値だからこそ成り立つこと: 割り算ができる（5 が素数）。1 歩ずつ（相生）も 2 歩ずつ（相剋）も 5 つすべてを巡る。違う 2 つの値の組は 1 歩違い 5 組と 2 歩違い 5 組に分かれる。どの値も 2 つに勝ち 2 つに負ける。2 を動かさない四半回転 `add(multiply(2, x), 3)` は 2 回で `not` になる。`generate` と `min` の 2 つでどんな関数も作れる（Post の定理）。
- 和と積と定数で、任意の五値関数を表せる。`1 − (x − c)⁴` が「x = c のとき 1、ほかは 0」になるため。

## 二値・三値との違い

二値で 1 つだった演算が、五値では 2 つ以上に分かれる。

| 二値 | 五値 | 内容 |
| --- | --- | --- |
| NOT | 否定 `not`（鏡映 `mirror`）／相生 `generate` | 否定は 2 回で元に戻る。相生は 1 つ先へ進む巡回で、5 回で元に戻る |
| XOR | 和 `add`／関係 `relation` | 和は `a+b`、関係は `b−a`（mod 5）。一列の `xor` もある |
| AND | 小 `and`（`min`）／積 `multiply`／負 `succumb` | 積は `a·b` |
| OR | 大 `or`（`max`）／勝 `prevail` | |

三値論理（trit-logic の Strong Kleene）は、真と偽の間に 3 つ目の値を置き、`false < null < true` という 1 本の順序の上で NOT・AND・OR を定める。五値の一列の論理も同じ形で、0 と 4 の間に 1・2・3 の 3 段階がある。K₃ の `null` のように、決められないことを結果へ伝える値は、ほとんどの演算には無い。例外は `andWeak`・`orWeak` で、2 が 1 つでもあれば 2 を返す。

## 輪の演算と五行の読み方（解釈の一例）

値を 1 を足す向きに輪に並べると、何歩離れているかで決まる演算ができる。関数の名前は五行（相生・相剋・勝・負）から借りている。数への割り当ては回路用のもので、河図などの伝統的な数と五行の対応とは一致しない。占術上の意味は主張しない。

1 つの値を取る演算:

| x | 0 木 | 1 火 | 2 土 | 3 金 | 4 水 | 意味 |
| --- | --- | --- | --- | --- | --- | --- |
| `generate` 相生 `x+1` | 1 火 | 2 土 | 3 金 | 4 水 | 0 木 | 1 歩先（x が生む行） |
| `overcome` 相剋 `x+2` | 2 土 | 3 金 | 4 水 | 0 木 | 1 火 | 2 歩先（x が剋す行） |
| `overcomeBy` `x+3` | 3 金 | 4 水 | 0 木 | 1 火 | 2 土 | 3 歩先（x を剋す行） |
| `generatedBy` `x+4` | 4 水 | 0 木 | 1 火 | 2 土 | 3 金 | 4 歩先（x を生む行） |
| `mirror` 鏡映 `4−x` | 4 水 | 3 金 | 2 土 | 1 火 | 0 木 | 一列の `not` と同じ |

2 つの値を取る演算（行が a、列が b）:

| `relation(a, b)` 関係 | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| **0** | 0 | 1 | 2 | 3 | 4 |
| **1** | 4 | 0 | 1 | 2 | 3 |
| **2** | 3 | 4 | 0 | 1 | 2 |
| **3** | 2 | 3 | 4 | 0 | 1 |
| **4** | 1 | 2 | 3 | 4 | 0 |

関係の値の読み方: 0 比和（同じ行）、1 a が b を生む、2 a が b を剋す、3 b が a を剋す、4 b が a を生む。

| `prevail(a, b)` 勝 | 0 木 | 1 火 | 2 土 | 3 金 | 4 水 |
| --- | --- | --- | --- | --- | --- |
| **0 木** | 0 | 1 | 0 | 3 | 0 |
| **1 火** | 1 | 1 | 2 | 1 | 4 |
| **2 土** | 0 | 2 | 2 | 3 | 2 |
| **3 金** | 3 | 1 | 3 | 3 | 4 |
| **4 水** | 0 | 4 | 2 | 4 | 4 |

勝は、相剋の組（木と土など）では剋す側、相生の組（木と火など）では生じられる側、同じ行どうしではその行を返す。`relation(a, b)` が 1 か 3 なら b、0・2・4 なら a。負 `succumb(a, b)` は選ばれなかった方を返す。

五行・方位・向きの読み方は、どれも「4 つの値（0・1・3・4）の間に、もう 1 つの値（2）がある」形で、trit-logic の「真と偽の間に中庸がある」と対になる。

| 値 | 五行 | 四属性と土用 | 東西南北と中央 | 上下左右と未入力 |
| --- | --- | --- | --- | --- |
| 0 | 木 | 木（春） | 東 | 右 |
| 1 | 火 | 火（夏） | 南 | 下 |
| 2 | 土 | 土用（基底） | 中央 | 未入力 |
| 3 | 金 | 金（秋） | 西 | 左 |
| 4 | 水 | 水（冬） | 北 | 上 |

上下左右は、北を上にした東西南北をそのまま画面の向きに読み替えたもの。説明するときは、次の事実に結び付ける。

- 輪の演算は歩数だけで決まり、土を含むどの値から見ても同じ形になる。土が「間」にあるのは一列に並べたときのこと。和の単位元は 0（木）、積の単位元は 1（火）で、2（土）ではない。
- 四属性と土用: 相生は木→火→土→金→水と進み、火から金へ移るところで土を通る。土は火に生じられ、金を生じ、木に剋され、水を剋す。勝 `prevail` では、土は火と水に勝ち、木と金に負ける。
- 東西南北と中央: 相生の輪は 東→南→中央→西→北→東。向かい合う方角は相剋の組（西の金が東の木を、北の水が南の火を剋す）。鏡映は東と北、南と西を入れ替える。
- 上下左右と未入力: 鏡映は右と上、下と左を入れ替え、未入力を動かさない。向かい合う向きは相剋の組で、勝は左右では左、上下では上。未入力を特別に扱う規則は無く、土もほかの値と同じに計算する（`andWeak`・`orWeak` を除く）。反対の向きへ移す関数も無い（右→左は `overcomeBy`、左→右は `overcome`）。
- 方位・季節・向きを扱う関数や定数は無い。

輪の演算の性質:

- 相生 `generate` は 5 回で元に戻り、2 回では戻らない。逆は `generatedBy`。相剋 `overcome` は相生を 2 回行ったもので、逆は `overcomeBy`。鏡映 `mirror` は 2 回で元に戻る。
- 関係は向きがある。`relation(b, a)` は `relation(a, b)` の 1 と 4、2 と 3 を入れ替えたものになる。`add(a, relation(a, b)) = b`。関係は鏡映と和で求まる: `relation(a, b) = generate(add(b, mirror(a)))`（二値の減算「反転して 1 を足す」と同じ形）。
- 2 倍すると、相生の一巡（0→1→2→3→4）が相剋の一巡（0→2→4→1→3）に写る: `multiply(2, generate(x)) = overcome(multiply(2, x))`。
- 勝・負は交換律・冪等律・吸収律（`prevail(a, succumb(a, b)) = a`）を満たすが、結合律は満たさない。どの行にも勝つ行と負ける行が 2 つずつあり、いちばん強い行が無いため。3 つ以上の値に続けて使うと、順番で結果が変わる。
- 鏡映は勝と負を入れ替える: `mirror(prevail(a, b)) = succumb(mirror(a), mirror(b))`。相生は勝・負をそのまま通す: `generate(prevail(a, b)) = prevail(generate(a), generate(b))`。
- 陰陽（2 値）はこのパッケージに入っていない。二値の NOT・XOR・AND・OR をそのまま使う。十進桁 `d = 5Y + X` の加算や繰り上がりも入っていない。

## 式を評価するとき

手計算せず、同梱スクリプトで評価してから答える（ライブラリ本体の関数を使うので、パッケージと同じ結果になる）。Node.js 18 以上が必要。

```sh
node "${CLAUDE_PLUGIN_ROOT}/skills/quint-logic/scripts/quint-eval.mjs" "<式>" [name=値 ...] [--json]
```

- 値: `0`〜`4`、`false` `unknown` `inconsistent` `known` `true`、`木` `火` `土` `金` `水`、`wood` `fire` `earth` `metal` `water`（大文字小文字を区別しない）。`false`〜`true` は Ferreira（2004）の ff・uu・ii・kk・tt にあたる別名で、割り当ては解釈の一例。
- 関数: 上の表の関数すべて（`not` `and` `or` `nand` `impliesLukasiewicz` `median` `divide` `generate` `relation` `prevail` など）。日本語の別名は `否定` `論理積` `論理和` `含意` `中央値` `和` `差` `反数` `積` `逆数` `商` `小` `大` `鏡映` `相生` `相剋` `関係` `勝` `負`。
- 中置演算子: `+`（和）、`-`（`a - b` は `relation(b, a)`）、`*`（積）と括弧。`*` が `+` `-` より先。単項の `-` は無い。
- 値を与えた変数はその値で評価し、値を与えなかった変数は 0〜4 を総当たりして Markdown の表を出す（未割り当ての変数は 3 個まで）。
- 結果は `3 金` のように数と五行の名前で出す。説明では数を主にして読む。`--json` を付けると `{ expression, assigned, variables, rows }` を数値の JSON で出す。
- 0 での割り算になる行は、表では `—` と出す。値の決まった式が 0 での割り算になるときは、エラーで終了コード 2。`--json` でも同じで、`result: null` の行を出したうえで終了コード 2。
- 構文エラーや不正な代入（`a=5` など）、長すぎる式や括弧の深すぎる式は終了コード 2。

例:

```sh
node "${CLAUDE_PLUGIN_ROOT}/skills/quint-logic/scripts/quint-eval.mjs" "nand(a, b)"              # a と b の表
node "${CLAUDE_PLUGIN_ROOT}/skills/quint-logic/scripts/quint-eval.mjs" "and(known, unknown)"     # => 1
node "${CLAUDE_PLUGIN_ROOT}/skills/quint-logic/scripts/quint-eval.mjs" "divide(3, 2)"            # => 4
node "${CLAUDE_PLUGIN_ROOT}/skills/quint-logic/scripts/quint-eval.mjs" "1 - (x-c)*(x-c)*(x-c)*(x-c)" c=2
node "${CLAUDE_PLUGIN_ROOT}/skills/quint-logic/scripts/quint-eval.mjs" "金 + 土"                 # => 0
node "${CLAUDE_PLUGIN_ROOT}/skills/quint-logic/scripts/quint-eval.mjs" "relation(a, b)" a=木     # b の表
```

`/quint-logic:quint-logic nand(a, b)` のように、スキル呼び出しの引数（ARGUMENTS）として式と代入が渡された場合は、それをそのままこのスクリプトに渡して評価し、結果を示す。

## コードを書くとき

### Python

Python 3.10 以上。リポジトリ直下で `python -m pip install .`。関数は snake_case（andWeak → and_weak）。予約語には `_` を付ける。値は整数 0〜4。`divide` は法 5 の体の商です。

```python
import quint_logic as L

assert L.and_(2, 0) == 0
assert L.divide(1, 3) == 2
```

符号なしの位取りは [cheatsheat/examples/radix.py](../../cheatsheat/examples/radix.py) の例を参照する。本体の公開 API には含めない。

### JavaScript（ES modules）

```sh
npm install git+https://github.com/radiann-kswg/quint-logic.git#v0.5.0
```

```js
import { TRUE, UNKNOWN, not, and, or, implies, divide } from '@radiann-kswg/quint-logic';
not(3);                 // 1
and(TRUE, UNKNOWN);     // 1 (UNKNOWN)
or(1, 3);               // 3
implies(4, 2);          // 2
divide(3, 2);           // 4: 2 × 4 = 3 (mod 5)
```

- 値は整数 `0`〜`4`。`FALSE`・`UNKNOWN`・`INCONSISTENT`・`KNOWN`・`TRUE` と `WOOD`〜`WATER` は、どちらもその定数（0〜4 の順）。それ以外（範囲外の数、小数、文字列、`null`、`undefined` など）は `RangeError`。`inverse(0)` と `divide(a, 0)` も `RangeError`。
- 輪の演算も同じモジュールにある（`import { WOOD, EARTH, generate, overcome, relation, prevail } from '@radiann-kswg/quint-logic';`。`relation(WOOD, EARTH)` は 2）。
- 独自の型は追加しない。結果も整数 `0`〜`4`。
- JavaScript の `+` `-` `*` は mod 5 にならないので、このパッケージの `add`・`subtract`・`multiply` を使う。

### C#（Unity / .NET 共通）

Unity と素の .NET は同じソース `unity/Runtime/QuintLogic.cs` を使う。名前空間は `RadianN.Logic`。

```csharp
using RadianN.Logic;

Quint a = QuintTruth.Known.And(QuintTruth.Unknown); // Fire（1、UNKNOWN）
Quint q = Quint.Metal.Divide(Quint.Earth);          // Water（4: 3 ÷ 2）
Quint next = Quint.Water.Generate();                // Wood（0）
```

- 値の型は `enum Quint { Wood, Fire, Earth, Metal, Water }`（0〜4。要素の名前は五行から借りたもの）。同じ値の定数 `QuintTruth.False`・`Unknown`・`Inconsistent`・`Known`・`True` もある（enum の外の定数。`ToString()` は五行名のまま）。
- 拡張メソッドは、JavaScript の関数名の先頭を大文字にしたもの（`Not` `And` `Or` `Nand` `ImpliesLukasiewicz` `Median` `Add` `Multiply` `Divide` `Mirror` `Generate` `Relation` `Prevail` など）。
- `(Quint)5` のような範囲外の値は `ArgumentOutOfRangeException`。`Quint.Wood.Inverse()` と 0 での `Divide` は `DivideByZeroException`。
- `Relation` の結果も `Quint` で返る。行の名前としてではなく 0〜4 の関係の値として読む（`(int)` に変換すると読みやすい）。結果を数として見せたいときも `(int)` に変換する。
- 名前空間は trit-logic と同じ `RadianN.Logic`。クラス名が違うので併用できる。

導入方法:

- **Unity**: Package Manager の **Install package from git URL** に `https://github.com/radiann-kswg/quint-logic.git?path=/unity#v0.5.0` を入力する。アセンブリ定義は `RadianN.QuintLogic`（`noEngineReferences: true`）。
- **.NET（C#）**: `dotnet/RadianN.QuintLogic.csproj`（.NET Standard 2.0、PackageId `RadianN.QuintLogic`）を使う。リポジトリを手元に置いて `ProjectReference` で参照するか、`dotnet pack dotnet -c Release -o artifacts` で作った `.nupkg` をローカルソースとして `dotnet add package RadianN.QuintLogic --source ./artifacts` で追加する。nuget.org への公開は、所有者が行うまでは前提にしない。

## 桁和を保って 1 単位ずつ移す

[3 桁の配分と反射 Gray 順](../../cheatsheat/README.md#fixed-sum)を開き、リポジトリ直下で `node cheatsheat/examples/demo.mjs` を実行する。整数の桁和 4 を保つ 15 語では、各移動で 2 桁が +1 と −1 になる。`400 → 004` は L1 が 8 なので周回させない。

## 固定値で割る・積の下位桁から余りを求める

符号なし 5 進の質問では、[定数で割る例と反例](../../cheatsheat/README.md#fixed-divmod)を開く。五値の真理値や体の `divide` とは区別する。
`SKILL.md` の 2 階層上（Claude Code では `${CLAUDE_PLUGIN_ROOT}`）で `node cheatsheat/examples/demo.mjs` を実行する。教材がない場合は[ソース一式](https://github.com/radiann-kswg/quint-logic/tree/main/cheatsheat)を参照する。

最初の積の上位が商。下位 k 桁に除数を掛け、二度目の積の上位が余り。`Ne < B` を先に確かめ、等号を含め条件を外れたら直接法は使わない。商は合うのに直接余りが外れる例（除数 12、入力 18）も示す。

## テスト

Python はリポジトリ直下で `python -m unittest discover -s tests`。

リポジトリのルートで `npm test`。Windows では `powershell -NoProfile -File tests/Test-QuintLogic.ps1` で C# 側の 684 ケースも確認できる。
