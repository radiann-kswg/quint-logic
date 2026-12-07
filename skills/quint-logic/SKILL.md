---
name: quint-logic
description: Five-valued logic over the five phases 木火土金水 (wood, fire, earth, metal, water = 0..4) as arithmetic mod 5 — 相生 X+1, 相剋 X+2, 鏡映 4−X, 和, 関係, 積, 小, 大, 勝, 負 — plus the chain logic on 0<1<2<3<4 (NOT / AND / OR / NAND / NOR / XOR / implication in the Kleene, Łukasiewicz and Gödel five-valued forms) and the field operations of GF(5) (negate, subtract, inverse, divide). Use when evaluating or explaining 5値論理・五値論理・五行の演算・相生・相剋・quint・quinary logic・五値の NAND/NOR/XOR/含意・mod 5 の割り算・Bi-Quinary の五行側, the example readings of the five values (四属性と土用の基底 / 東西南北・中央 / 上下左右・未入力), building operation tables, or writing JavaScript / Unity C# / .NET C# code with the @radiann-kswg/quint-logic npm package, the com.radiann-kswg.quint-logic Unity package or the Radiann.QuintLogic NuGet package.
argument-hint: "[expression] [name=0..4|木..水|wood..water|false..true ...]"
---

# Quint Logic（五行の五値論理）

このプラグインは、五行を 5 つの値として扱う論理演算です。値は相生順に 木 0・火 1・土 2・金 3・水 4 で、演算はすべて 5 で割った余り（mod 5）の計算です。

同じ 5 つの値を 3 通りに見ます。輪（相生・相剋・関係・勝・負）、一列（`0<1<2<3<4` の上の NOT・AND・OR・NAND・NOR・XOR・含意）、体（mod 5 の足し算・引き算・掛け算・割り算）です。

輪の演算と、和・関係・積・小・大・鏡映の定義は [BiQuinaryDecimalistStructure の演算仕様](https://github.com/radiann-kswg/BiQuinaryDecimalistStructure/blob/main/docs/ARCHITECTURE.md)「五行・陰陽の論理演算」に従います。一列の論理と、反数・差・逆数・商は、このパッケージで足したもので、表の正本はリポジトリの `docs/OPERATIONS.md` です。数への割り当ては回路用のもので、河図などの伝統的な数と五行の対応とは一致しません。5 つの値の読み方は 1 つに決めていません。占術上の意味は主張しません。

## 5 つの値の読み方（解釈の一例）

パッケージが定めているのは、0〜4 の値と演算の結果だけ。5 つの値が何を表すかは 1 つに決めていない。値と関数の名前は五行だが、次の 3 つはどれも解釈の一例として説明する（trit-logic が `null` の「中庸」「未確定」を解釈の一例として並べるのと同じ扱い）。どれも「4 つの値（木・火・金・水）の間に、もう 1 つの値（土）がある」という形で、trit-logic の「真と偽の間に中庸がある」と対になる。

| 値 | 四属性と土用 | 東西南北と中央 | 上下左右と未入力 |
| --- | --- | --- | --- |
| 木 0 | 木（春） | 東 | 右 |
| 火 1 | 火（夏） | 南 | 下 |
| 土 2 | 土用（基底） | 中央 | 未入力 |
| 金 3 | 金（秋） | 西 | 左 |
| 水 4 | 水（冬） | 北 | 上 |

上下左右は、北を上にした東西南北をそのまま画面の向きに読み替えたもの。説明するときは、次の事実に結び付ける。

- どの読み方でも: 土は値の並びの真ん中の 2 で、鏡映 `mirror` で動かないのは土だけ（trit-logic の `not(null) = null` と同じ形）。土を 0 として数え直すと `x−2` は −2〜+2 になり、鏡映は符号の反転になる。
- どの読み方でも: 相生・相剋・関係・勝・負は輪の上の歩数だけで決まり、土を含むどの値から見ても同じ形になる。土が「間」にあるのは並べ方の上でのこと。和の単位元は木（0）、積の単位元は火（1）で、土ではない。
- 四属性と土用: 相生は木→火→土→金→水と進み、火から金へ移るところで土を通る。土は火に生じられ、金を生じ、木に剋され、水を剋す。勝 `prevail` では、土は火と水に勝ち、木と金に負ける。
- 東西南北と中央: 相生の輪は 東→南→中央→西→北→東。向かい合う方角は相剋の組（西の金が東の木を、北の水が南の火を剋す）。鏡映は東と北、南と西を入れ替える。
- 上下左右と未入力: 鏡映は右と上、下と左を入れ替え、未入力を動かさない。向かい合う向きは相剋の組で、勝は左右では左、上下では上。未入力を特別に扱う規則は無く、土もほかの値と同じに計算する。反対の向きへ移す関数も無い（右→左は `overcomeBy`、左→右は `overcome`）。
- 方位・季節・向きを扱う関数や定数は無い。占術上の意味は主張しない。

## 二値・三値との違い

二値で 1 つだった演算が、五行では 2 つに分かれます。

| 二値 | 五行 | 内容 |
| --- | --- | --- |
| NOT | 相生 `generate`／鏡映 `mirror` | 相生は 1 つ先へ進む巡回で、5 回で元に戻る。鏡映は 2 回で元に戻る |
| XOR | 和 `add`／関係 `relation` | 和は `a+b`、関係は `b−a` |
| AND | 積 `multiply`／小 `min`／負 `succumb` | 積は `a·b` |
| OR | 大 `max`／勝 `prevail` | |

三値論理（trit-logic の Strong Kleene）は、真と偽の間に 3 つ目の値を置き、`false < null < true` という 1 本の順序の上で NOT・AND・OR を定めます。五行の 5 つの値も、4 つの値の間に土を置く形で読めます（解釈の一例）。数値の順序 `0<1<2<3<4` でも土は真ん中ですが、相生・相剋は巡回していて上下がありません。小・大は数値の順序による演算で、五行としての意味は持ちません。五行の関係（相生・相剋）で 2 つの値から 1 つを選ぶのが勝・負です。K₃ の `null` のように、決められないことを結果へ伝える値は、ほとんどの演算にはありません。土を「未入力」と読む場合も、演算は土をほかの値と同じに計算します。例外は `andWeak`・`orWeak` で、土が 1 つでもあれば土を返します。

## 一列の論理と体の演算

輪の演算のほかに、次の関数がある。すべての表は、リポジトリの `docs/OPERATIONS.md` が正本。説明するときは、手元で表を作らず、下の式評価スクリプトで確かめる。

| 関数 | 見方 | 決まり |
| --- | --- | --- |
| `not` `and` `or` | 一列（Kleene の五値版） | `mirror`・`min`・`max` の別名。`4−x`・小さい方・大きい方 |
| `nand` `nor` `xor` `xnor` `implies` | 一列 | `not(and)`・`not(or)`・`and(or(a, b), nand(a, b))`・`not(xor)`・`or(not(a), b)` |
| `impliesLukasiewicz` | Łukasiewicz（Ł₅） | `min(4, 4 − a + b)`。`a ≤ b` なら水（4） |
| `andLukasiewicz` `orLukasiewicz` | Ł₅ の強い連言・選言 | `max(0, a + b − 4)`・`min(4, a + b)`。選言は 4 で止まる足し算 |
| `impliesGodel` | Gödel（G₅） | `a ≤ b` なら水（4）、そうでなければ `b` |
| `andWeak` `orWeak` | Bochvar・Weak Kleene の形 | 土が 1 つでもあれば土、無ければ小／大 |
| `median` | 3 入力 | 3 つの値の真ん中。3 つめが木・水なら `and`・`or` |
| `negate` `subtract` | 体 | `−x`・`a − b`。`subtract(a, b) = relation(b, a)` |
| `inverse` `divide` | 体 | `x⁻¹`（1→1、2→3、3→2、4→4）・`a·b⁻¹`。木（0）の逆数と 0 での割り算は無い |

- 一列の論理では、読み方の一例として木（0）が偽、水（4）が真、その間が 3 段階の中間。この並びに五行としての意味は無い。
- `not`・`and`・`or` は交換律・結合律・分配律・ド・モルガンの法則を満たす。勝・負は結合律を満たさないので、3 つ以上の値をまとめるなら `and`・`or`・`median` が向く。
- 木・土・水だけを使うと、trit-logic の `false`・`null`・`true` と同じ表になる（K₃・Ł₃・G₃・Weak Kleene のどれも）。trit-logic の RM₃・McCarthy・`consensus`・`cycleUp`／`cycleDown`・`is*` に当たる関数は無い（巡回は相生 `generate` がある）。
- Ferreira の五値論理（2004）は、ff 木・uu 火・ii 土・kk 金・tt 水 と割り当てると、¬・∧・∨ が `not`・`and`・`or`、もう 1 組の ∧・∨ が `andWeak`・`orWeak` と同じ表になる。論文のほかの否定や含意は入っていない。Belnap の四値に 1 つ足した形の五値論理も入っていない。
- 5 つの値だからこそ成り立つこと: 割り算ができる（5 が素数）。相生も相剋も 5 つすべてを巡る。違う 2 つの値の組は相生 5 組と相剋 5 組に分かれる。どの値も 2 つに勝ち 2 つに負ける。土を動かさない四半回転 `add(multiply(2, x), 3)` は 2 回で鏡映になる。`generate` と `min` の 2 つでどんな関数も作れる（Post の定理）。

## 演算表

1 つの値を取る演算:

| x | 木 0 | 火 1 | 土 2 | 金 3 | 水 4 | 意味 |
| --- | --- | --- | --- | --- | --- | --- |
| `generate` 相生 `x+1` | 火 | 土 | 金 | 水 | 木 | x が生む行 |
| `overcome` 相剋 `x+2` | 土 | 金 | 水 | 木 | 火 | x が剋す行 |
| `overcomeBy` `x+3` | 金 | 水 | 木 | 火 | 土 | x を剋す行 |
| `generatedBy` `x+4` | 水 | 木 | 火 | 土 | 金 | x を生む行 |
| `mirror` 鏡映 `4−x` | 水 | 金 | 土 | 火 | 木 | 土を軸に木と水、火と金を入れ替える |

2 つの値を取る演算（行が a、列が b）:

| `add(a, b)` 和 | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| **0** | 0 | 1 | 2 | 3 | 4 |
| **1** | 1 | 2 | 3 | 4 | 0 |
| **2** | 2 | 3 | 4 | 0 | 1 |
| **3** | 3 | 4 | 0 | 1 | 2 |
| **4** | 4 | 0 | 1 | 2 | 3 |

| `relation(a, b)` 関係 | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| **0** | 0 | 1 | 2 | 3 | 4 |
| **1** | 4 | 0 | 1 | 2 | 3 |
| **2** | 3 | 4 | 0 | 1 | 2 |
| **3** | 2 | 3 | 4 | 0 | 1 |
| **4** | 1 | 2 | 3 | 4 | 0 |

関係の値の読み方: 0 比和（同じ行）、1 a が b を生む、2 a が b を剋す、3 b が a を剋す、4 b が a を生む。

| `multiply(a, b)` 積 | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| **0** | 0 | 0 | 0 | 0 | 0 |
| **1** | 0 | 1 | 2 | 3 | 4 |
| **2** | 0 | 2 | 4 | 1 | 3 |
| **3** | 0 | 3 | 1 | 4 | 2 |
| **4** | 0 | 4 | 3 | 2 | 1 |

`min(a, b)` と `max(a, b)` は数値の小さい方・大きい方です。

| `prevail(a, b)` 勝 | 木 | 火 | 土 | 金 | 水 |
| --- | --- | --- | --- | --- | --- |
| **木** | 木 | 火 | 木 | 金 | 木 |
| **火** | 火 | 火 | 土 | 火 | 水 |
| **土** | 木 | 土 | 土 | 金 | 土 |
| **金** | 金 | 火 | 金 | 金 | 水 |
| **水** | 木 | 水 | 土 | 水 | 水 |

勝は、相剋の組（木と土など）では剋す側、相生の組（木と火など）では生じられる側、同じ行どうしではその行を返します。`relation(a, b)` が 1 か 3 なら b、0・2・4 なら a です。負 `succumb(a, b)` は選ばれなかった方を返します。

## 性質（説明するときの注意）

- 相生 `generate` は 5 回で元に戻り、2 回では戻らない。逆は `generatedBy`。相剋 `overcome` は相生を 2 回行ったもので、逆は `overcomeBy`。鏡映 `mirror` は 2 回で元に戻る。
- 関係は向きがある。`relation(b, a)` は `relation(a, b)` の 1 と 4、2 と 3 を入れ替えたものになる。`add(a, relation(a, b)) = b`。
- 関係は鏡映と和で求まる: `relation(a, b) = generate(add(b, mirror(a)))`。二値の減算（反転して 1 を足す）と同じ形。
- 2 倍すると、相生の一巡（木火土金水）が相剋の一巡（木土水火金）に写る: `multiply(2, generate(x)) = overcome(multiply(2, x))`。
- 小・大は鏡映とド・モルガン則を満たす: `mirror(min(a, b)) = max(mirror(a), mirror(b))`。
- 和と積と定数で、任意の五値関数を表せる。`1 − (x − c)⁴` が「x = c のとき 1、ほかは 0」になるため。0 以外の値には積の逆元がある（`1·1`、`2·3`、`4·4` が 1）。
- 勝・負は交換律・冪等律・吸収律（`prevail(a, succumb(a, b)) = a`）を満たすが、結合律は満たさない。どの行にも勝つ行と負ける行が 2 つずつあり、いちばん強い行が無いため。3 つ以上の値に続けて使うと、順番で結果が変わる。
- 鏡映は勝と負を入れ替える: `mirror(prevail(a, b)) = succumb(mirror(a), mirror(b))`。相生は勝・負をそのまま通す: `generate(prevail(a, b)) = prevail(generate(a), generate(b))`。
- 陰陽（2 値）はこのパッケージに入っていない。二値の NOT・XOR・AND・OR をそのまま使う。十進桁 `d = 5Y + X` の加算や繰り上がりも入っていない。

## 式を評価するとき

手計算せず、同梱スクリプトで評価してから答える（ライブラリ本体の関数を使うので、パッケージと同じ結果になる）。Node.js 18 以上が必要。

```sh
node "${CLAUDE_PLUGIN_ROOT}/skills/quint-logic/scripts/quint-eval.mjs" "<式>" [name=値 ...] [--json]
```

- 値: `0`〜`4`、`木` `火` `土` `金` `水`、`wood` `fire` `earth` `metal` `water`、`false` `unknown` `inconsistent` `known` `true`（大文字小文字を区別しない）。最後の組は Ferreira（2004）の ff・uu・ii・kk・tt にあたる別名で、割り当ては解釈の一例。
- 関数: `generate` `overcome` `overcomeBy` `generatedBy` `mirror` `add` `relation` `multiply` `min` `max` `prevail` `succumb` と、上の表の関数すべて（`nand`、`impliesLukasiewicz`、`median`、`divide` など）。日本語の別名は `相生` `相剋` `鏡映` `和` `関係` `積` `小` `大` `勝` `負` `否定` `論理積` `論理和` `含意` `中央値` `反数` `差` `逆数` `商`。
- 中置演算子: `+`（和）、`-`（`a - b` は `relation(b, a)`）、`*`（積）と括弧。`*` が `+` `-` より先。単項の `-` は無い。
- 値を与えた変数はその値で評価し、値を与えなかった変数は 0〜4 を総当たりして Markdown の表を出す（未割り当ての変数は 3 個まで）。
- 結果は `3 金` のように数と行の名前で出す。`--json` を付けると `{ expression, assigned, variables, rows }` を数値の JSON で出す。
- 0（木）での割り算になる行は、表では `—` と出す。値の決まった式が 0 での割り算になるときは、エラーで終了コード 2。
- 構文エラーや不正な代入（`a=5` など）は終了コード 2。

例:

```sh
node "${CLAUDE_PLUGIN_ROOT}/skills/quint-logic/scripts/quint-eval.mjs" "金 + 土"                 # => 0 木
node "${CLAUDE_PLUGIN_ROOT}/skills/quint-logic/scripts/quint-eval.mjs" "relation(a, b)" a=木     # b の表
node "${CLAUDE_PLUGIN_ROOT}/skills/quint-logic/scripts/quint-eval.mjs" "勝(木, 金)"              # => 3 金
node "${CLAUDE_PLUGIN_ROOT}/skills/quint-logic/scripts/quint-eval.mjs" "1 - (x-c)*(x-c)*(x-c)*(x-c)" c=2
node "${CLAUDE_PLUGIN_ROOT}/skills/quint-logic/scripts/quint-eval.mjs" "nand(a, b)"              # a と b の表
node "${CLAUDE_PLUGIN_ROOT}/skills/quint-logic/scripts/quint-eval.mjs" "divide(3, 2)"            # => 4 水
```

`/quint-logic:quint-logic 相剋(木)` のように、スキル呼び出しの引数（ARGUMENTS）として式と代入が渡された場合は、それをそのままこのスクリプトに渡して評価し、結果を示す。

## コードを書くとき

### JavaScript（ES modules）

```sh
npm install git+https://github.com/radiann-kswg/quint-logic.git#v0.2.0
```

```js
import { WOOD, FIRE, EARTH, METAL, WATER, generate, overcome, mirror, add, relation, prevail } from '@radiann-kswg/quint-logic';
generate(WATER);        // 0 (WOOD)
overcome(WOOD);         // 2 (EARTH)
mirror(FIRE);           // 3 (METAL)
add(METAL, EARTH);      // 0 (WOOD)
relation(WOOD, EARTH);  // 2: 木が土を剋す
prevail(WOOD, METAL);   // 3 (METAL): 金が木を剋す
```

- 値は整数 `0`〜`4`。`WOOD`〜`WATER` はその定数。`FALSE`・`UNKNOWN`・`INCONSISTENT`・`KNOWN`・`TRUE` は同じ値の別名（Ferreira 2004 の ff・uu・ii・kk・tt。解釈の一例）。それ以外（範囲外の数、小数、文字列、`null`、`undefined` など）は `RangeError`。`inverse(0)` と `divide(a, 0)` も `RangeError`。
- 一列の論理と体の演算も同じモジュールにある（`import { not, and, or, nand, implies, impliesLukasiewicz, median, divide } from '@radiann-kswg/quint-logic';`）。
- 独自の型は追加しない。結果も整数 `0`〜`4`。
- JavaScript の `+` `-` `*` は mod 5 にならないので、五行の値にはこのパッケージの関数を使う。

### C#（Unity / .NET 共通）

Unity と素の .NET は同じソース `unity/Runtime/QuintLogic.cs` を使う。名前空間は `Radiann.Logic`。

```csharp
using Radiann.Logic;

Quint next = Quint.Water.Generate();              // Wood
Quint relation = Quint.Wood.Relation(Quint.Earth); // Earth（2: 木が土を剋す）
```

- 値は `enum Quint { Wood, Fire, Earth, Metal, Water }`（0〜4）。同じ値の別名は `QuintTruth.False`・`Unknown`・`Inconsistent`・`Known`・`True`（enum の外の定数。`ToString()` は五行名のまま）。拡張メソッド `Generate` `Overcome` `OvercomeBy` `GeneratedBy` `Mirror` `Add` `Relation` `Multiply` `Min` `Max` `Prevail` `Succumb` を提供する。一列の論理と体の演算は、JavaScript の関数名の先頭を大文字にしたもの（`Not`・`Nand`・`ImpliesLukasiewicz`・`Median`・`Divide` など）。
- `(Quint)5` のような範囲外の値は `ArgumentOutOfRangeException`。`Quint.Wood.Inverse()` と `Wood` での `Divide` は `DivideByZeroException`。
- `Relation` の結果も `Quint` で返る。行の名前としてではなく 0〜4 の関係の値として読む（`(int)` に変換すると読みやすい）。
- 名前空間は trit-logic と同じ `Radiann.Logic`。クラス名が違うので併用できる。

導入方法:

- **Unity**: Package Manager の **Install package from git URL** に `https://github.com/radiann-kswg/quint-logic.git?path=/unity#v0.2.0` を入力する。アセンブリ定義は `Radiann.QuintLogic`（`noEngineReferences: true`）。
- **.NET（C#）**: `dotnet/Radiann.QuintLogic.csproj`（.NET Standard 2.0、PackageId `Radiann.QuintLogic`）を使う。リポジトリを手元に置いて `ProjectReference` で参照するか、`dotnet pack dotnet -c Release -o artifacts` で作った `.nupkg` をローカルソースとして `dotnet add package Radiann.QuintLogic --source ./artifacts` で追加する。nuget.org への公開は、所有者が行うまでは前提にしない。

## テスト

リポジトリのルートで `npm test`。Windows では `powershell -NoProfile -File tests/Test-QuintLogic.ps1` で C# 側の 659 ケースも確認できる。
