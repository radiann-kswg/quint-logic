# Quint Logic

**0〜4 の 5 つの値の上で、否定・連言・選言・含意などの論理演算と、5 で割った余りの四則を計算する、依存ライブラリなしの五値論理です。**

JavaScript、Unity C#、.NET C# で使えます。三値論理の [trit-logic](https://github.com/radiann-kswg/trit-logic) と対になるパッケージです。

NOT・AND・OR・NAND・NOR・XOR・含意を、Kleene・Łukasiewicz・Gödel・Bochvar の五値版として持ち、先行する五値論理（Ferreira, 2004）の真理値の名前でも書けます。5 が素数なので、割り算もできます。値と一部の関数には五行（木・火・土・金・水）の名前も付けていますが、五行は値の読み方の一例で、後ろの節「五行の演算と読み方（解釈の一例）」にまとめています。

## 5 つの値

パッケージが定めているのは、0〜4 の 5 つの値と、その演算の結果だけです。5 つの値が何を表すかは 1 つに決めていません。次の表の読み方は、どれも解釈の一例です。

| 値 | 偽から真への度合い | 先行する五値論理（Ferreira） | 五行の名前 |
| --- | --- | --- | --- |
| 0 | 確実に偽 | 偽 ff `FALSE` | 木 `WOOD` |
| 1 | おそらく偽 | 未知 uu `UNKNOWN` | 火 `FIRE` |
| 2 | 不明（中立） | 矛盾 ii `INCONSISTENT` | 土 `EARTH` |
| 3 | おそらく真 | 既知 kk `KNOWN` | 金 `METAL` |
| 4 | 確実に真 | 真 tt `TRUE` | 水 `WATER` |

- 値は整数 `0`〜`4` です。`FALSE`〜`TRUE` と `WOOD`〜`WATER` は、どちらもその定数（別名）で、混ぜて使えます。
- どの読み方でも、2 は値の並びの真ん中にあり、否定 `not` で動かない値は 2 だけです。trit-logic の NOT が真と偽を入れ替え、間の値をそのままにするのと同じ形です。
- 両端と真ん中（0・2・4）だけを使うと、trit-logic の `false`・`null`・`true` と同じ表になります。五値では、その間に 1 と 3 の 2 段階が加わります。

## 演算の 3 つの見方

同じ 5 つの値でも、並べ方を変えると、その上で決まる演算の族が変わります。このパッケージの演算は、次の 3 つの見方のどれかに属します。

| 見方 | 並べ方 | 演算 | この文書の節 |
| --- | --- | --- | --- |
| 一列 | 0 < 1 < 2 < 3 < 4 と並べる。決め手は大小 | `not`・`and`・`or`・`nand`・`nor`・`xor`・`implies`・`median` など | 「一列の論理」 |
| 体 | 5 で割った余りで計算する。決め手は四則 | `add`・`subtract`・`negate`・`multiply`・`inverse`・`divide` | 「体の演算」 |
| 輪 | 1 を足す向きに輪にする。決め手は歩数 | `generate`・`overcome`・`relation`・`prevail`・`succumb` | 「五行の演算と読み方」 |

![図1　同じ 5 つの値の 3 つの見方。輪（歩数）、一列（大小）、体（四則）と、それぞれに属する演算](docs/design/images/three_views.png)

3 つの見方は重なっています。一列の否定 `not` は体では `4 − x` で、輪では鏡映 `mirror` と呼んでいます。輪の `generate` は体の「1 を足す」で、`relation(a, b)` は「b から a を引く」です。

## 一列の論理

5 つの値を 0 < 1 < 2 < 3 < 4 と一列に並べると、二値や三値と同じ形の論理演算になります。NOT は `4 − x`、AND は小さい方、OR は大きい方です（`mirror`・`min`・`max` の別名でもあります）。

![図2　一列の論理。not の表と、and・or・nand・nor・xor の 5×5 の表](docs/design/images/chain_logic.png)

```js
import { not, and, or, nand, nor, xor, implies } from '@radiann-kswg/quint-logic';
nand(3, 1);    // 3: not(and(3, 1))
nor(3, 1);     // 1: not(or(3, 1))
xor(4, 1);     // 3
implies(3, 1); // 1: or(not(3), 1)
```

- `not`・`and`・`or` は、交換律・結合律・分配律・ド・モルガンの法則を満たします。3 つ以上の値をまとめるときにも使えます。
- 図の中の数の横の漢字は、五行の名前です。読み方の一例として添えています。

### 一列の読み方（解釈の一例）

一列の論理が使うのは値の大小だけなので、小さい方から大きい方へ並ぶものなら何でも当てられます。次の 2 つは解釈の一例です。

| 値 | 偽から真への度合い | Łukasiewicz の値 | 信号の向きと強さ（IEEE 1164 の値） |
| --- | --- | --- | --- |
| 0 | 確実に偽 | 0 | `0` 強い 0 |
| 1 | おそらく偽 | ¼ | `L` 弱い 0 |
| 2 | 不明（中立） | ½ | `Z` ハイインピーダンス |
| 3 | おそらく真 | ¾ | `H` 弱い 1 |
| 4 | 確実に真 | 1 | `1` 強い 1 |

- 度合いの読み方では、`and` は確からしさの低い方、`or` は高い方を取り、`not` は確からしさを裏返します。値を 0・¼・½・¾・1 と書き直すと、`impliesLukasiewicz` などは Łukasiewicz の五値論理の式そのものになります。
- 信号の読み方で借りているのは、値の並びだけです。VHDL の IEEE 1164 は 9 つの値を持ち、その論理演算は `L` を 0、`H` を 1 として計算し（`not 'L'` は `'1'`）、`Z` を入れると `X` を返します。複数の出力をつないだときの解決（`Z` は相手に譲る）も、このパッケージにはありません。

### 含意と、ほかの体系の演算

含意は 3 つあります。Kleene 流の `implies` は `or(not(a), b)`、Łukasiewicz の `impliesLukasiewicz` と Gödel の `impliesGodel` は、a が b 以下なら 4 を返します。

![図3　含意の 3 通り（implies・impliesLukasiewicz・impliesGodel）と、orLukasiewicz・andWeak の表、Ferreira の五値論理との割り当て](docs/design/images/chain_systems.png)

- `orLukasiewicz` は 4 で止まる足し算で、`andLukasiewicz` はその裏返しです。
- `andWeak`・`orWeak`（Bochvar の形）は、2 が 1 つでもあれば 2 を返します。無ければ小さい方・大きい方です。
- `median` は 3 つの値の真ん中を返します。

### 先行する五値論理（Ferreira）

Ferreira の五値論理（[A five-valued logic and a system](https://journal.info.unlp.edu.ar/JCST/article/view/891), JCS&T 4(3), 2004）は、値を tt（真）・kk（知られている可能性があり、矛盾は無い）・ii（矛盾）・uu（未知）・ff（偽）の 5 つとします。これを 4・3・2・1・0 に当てると、論文の否定・連言・選言の表が、このパッケージの `not`・`and`・`or`（もう 1 組は `andWeak`・`orWeak`）と一致します。

この読み方の名前は、値の別名として使えます。

```js
import { TRUE, KNOWN, INCONSISTENT, UNKNOWN, FALSE, not, and, andWeak } from '@radiann-kswg/quint-logic';
not(TRUE);                    // 0 (FALSE)
and(KNOWN, UNKNOWN);          // 1 (UNKNOWN)
andWeak(INCONSISTENT, FALSE); // 2 (INCONSISTENT)
```

- 矛盾（2）は否定で動かない真ん中の値で、`andWeak`・`orWeak` では 1 つでもあれば結果が矛盾になります。
- 名前は論文の値の意味を英語にしたもので、論文が定数名を定めているわけではありません。この割り当ても解釈の一例です。
- C# では `QuintTruth.True` のような定数として用意しています。

すべての表と、ほかの五値論理との対応は [docs/OPERATIONS.md](docs/OPERATIONS.md) にあります。

## 体の演算

5 が素数なので、0 以外の値には逆数があり、割り算ができます（`inverse`・`divide`、反数は `negate`、差は `subtract`、和は `add`、積は `multiply`）。4 つや 6 つの値ではできません。

![図4　体の演算。multiply と divide の表、逆数の組、2 に何を掛けたら 1 になるかを 5 つ・4 つ・6 つの値で比べた表](docs/design/images/field.png)

## 5 つの値だからこそ

値が 5 つあることで初めて成り立つことがあります。

![図5　5 つの値だからこそ成り立つこと。1 歩ずつと 2 歩ずつの巡回、2 勝 2 敗の総当たり、2 を動かさない四半回転、2 つの演算から作れる関数の数](docs/design/images/only_five.png)

- 1 歩ずつ巡る輪も、2 歩ずつ巡る輪も、5 つすべてを通ります。違う 2 つの値の組は、1 歩違いの組と 2 歩違いの組にちょうど 5 組ずつ分かれます。
- どの値も 2 つに勝ち、2 つに負ける総当たり（勝 `prevail`・負 `succumb`）は、値の数が奇数のときだけ作れます。
- 2 を動かさない四半回転 `add(multiply(2, x), 3)` は 0→3→4→1→0 と巡り、2 回行うと `not` になります。三値論理には「2 回で NOT になる演算」はありません。
- `generate`（1 を足す）と `min` の 2 つを組み合わせると、5 つの値の上のどんな関数も作れます（Post の定理）。

詳しくは [docs/OPERATIONS.md](docs/OPERATIONS.md)「5 つの値だからこそ」にあります。

## 五行の演算と読み方（解釈の一例）

ここからは、5 つの値に五行（木・火・土・金・水）の名前を当てた読み方と、その名前を付けた輪の演算です。値と演算の結果は、ここまでの節と同じです。

### 五行・方位・向きの読み方

どれも、「4 つの値があり、その間にもう 1 つの値がある」という形をしています。4 つに当たるのが 0・1・3・4、間に当たるのが 2 です。trit-logic の「真と偽の間に中庸がある」という読み方と、対になる形です。

| 値 | 五行の名前 | 四属性と土用 | 東西南北と中央 | 上下左右と未入力 |
| --- | --- | --- | --- | --- |
| 0 | 木 `WOOD` | 木（春） | 東 | 右 |
| 1 | 火 `FIRE` | 火（夏） | 南 | 下 |
| 2 | 土 `EARTH` | 土用（基底） | 中央 | 未入力 |
| 3 | 金 `METAL` | 金（秋） | 西 | 左 |
| 4 | 水 `WATER` | 水（冬） | 北 | 上 |

![図6　解釈の一例。木・火・金・水を東・南・西・北に、土を中央に置いた配置と、土から見た 4 つの値との間柄](docs/design/images/four_and_center.png)

- **四属性と、基底の土用**: 木・火・金・水が春・夏・秋・冬に当たり、土は季節の変わり目の土用に当たります。相生 `generate` は木→火→土→金→水→木と進み、火から金へ移るところで土を通ります。土は 4 つの属性のそれぞれと違う間柄にあり、火に生じられ、金を生じ、木に剋され、水を剋します。
- **東西南北と中央**: 木・火・金・水を東・南・西・北に、土を中央に置きます（図 6 は北が上）。相生は東・南・西・北の順に巡る輪で、南から西へ移るところだけ中央を通ります。向かい合う方角は相剋の組で、鏡映は中央を動かさず、東と北、南と西を入れ替えます。
- **上下左右と未入力**: 十字キーのように、4 つの向きと、どの向きも入っていない状態を当てます。図 6 の東西南北をそのまま画面の向きに読み替えると、右が木、下が火、未入力が土、左が金、上が水です。鏡映は未入力を動かさず、右と上、下と左を入れ替えます。向かい合う向き（左右、上下）は相剋の組で、勝 `prevail` は左右では左、上下では上を返します。
- 演算は、土（未入力）もほかの値と同じ 1 つの値として計算します（`andWeak`・`orWeak` だけは、土が 1 つでもあれば土を返します）。和 `add` で相手を変えない値は木（0）で、土ではありません。

輪の演算（相生・相剋・関係・勝・負）は、輪の上で何歩離れているかだけで決まります。そのため、土を含むどの値から見ても同じ形になり、値の間に優劣はありません。土が「間」にあるのは、一列に並べたときのことです。

### 1 つの値から見た 4 つの相手

値を 1 を足す向き（相生の順）に輪に並べると、ある値から見た相手は「何歩先か」で決まります。1 歩先が生む行、2 歩先が剋す行、3 歩先が自分を剋す行、4 歩先が自分を生む行です。どの値から見ても同じ形になります。

![図7　木を例にした 4 つの相手。実線が相生、破線が相剋](docs/design/images/four_neighbors.png)

### 鏡映と関係

鏡映 `mirror`（一列の `not` と同じ）は、5 つの並びを土で折り返して、木と水、火と金を入れ替えます。関係 `relation(a, b)` は、a から b まで相生の向きに何歩かを数え、その歩数が 2 つの行の間柄を表します。

![図8　鏡映の入れ替えと、関係の値 0〜4 の読み方](docs/design/images/mirror_relation.png)

十進の桁を `d = 5Y + X`（Y は陰陽、X は五行）と分けると、九の補数 `9 − d` は陰陽の反転と五行の鏡映になります。土の桁 2 と 7 は互いに入れ替わり、五行は土のままです。陰陽と桁はこのパッケージの外で、[BiQuinaryDecimalistStructure](https://github.com/radiann-kswg/BiQuinaryDecimalistStructure) が扱います。

### 勝と負

勝 `prevail(a, b)` は、五行の関係で 2 つの行から 1 つを選びます。相剋の組では剋す側、相生の組では生じられる側、同じ行どうしではその行です。負 `succumb(a, b)` は選ばれなかった方を返します。

![図9　勝 prevail(a, b) の表と 3 つの決まり](docs/design/images/prevail.png)

どの行も、ほかの 4 つのうち 2 つに勝ち、2 つに負けます。いちばん強い行が無いため、勝と負は結合律を満たしません。3 つ以上の値をまとめるときは、一列の `and`・`or` が向いています。

### 二値の演算は 2 つに分かれる

二値の NOT・XOR・AND は、五値ではそれぞれ相生と鏡映、和と関係、積と小の 2 つに分かれます。

![図10　二値の NOT・XOR・AND と、五値で対応する 2 つずつの演算](docs/design/images/binary_split.png)

## 演算の一覧

| 演算 | 式 | 内容 |
| --- | --- | --- |
| `not`／`and`／`or` | `4−x`／小／大 | 一列の論理の否定・連言・選言。`mirror`・`min`・`max` の別名 |
| `nand`／`nor`／`xor`／`xnor` | | `not(and)`／`not(or)`／`and(or(a, b), nand(a, b))`／`not(xor)` |
| `implies` | `max(4−a, b)` | Kleene 流の含意 |
| `impliesLukasiewicz`／`impliesGodel` | `min(4, 4−a+b)`／`a≤b` なら 4、ほかは `b` | Łukasiewicz・Gödel の含意 |
| `andLukasiewicz`／`orLukasiewicz` | `max(0, a+b−4)`／`min(4, a+b)` | Łukasiewicz の強い連言・選言。選言は 4 で止まる足し算 |
| `andWeak`／`orWeak` | | 2 が 1 つでもあれば 2、無ければ小／大 |
| `median` | | 3 つの値の真ん中 |
| 和 `add`／差 `subtract`／反数 `negate` | `a+b`／`a−b`／`−x` | 5 で割った余り |
| 積 `multiply` | `a·b` | |
| 逆数 `inverse`／商 `divide` | `x⁻¹`／`a·b⁻¹` | 0 の逆数と、0 での割り算は無い |
| 小 `min`／大 `max` | | 数値の順序 `0<1<2<3<4` による |
| 鏡映 `mirror` | `4−x` | 2 を軸に 0 と 4、1 と 3 を入れ替える |
| 相生 `generate` | `x+1` | 輪の 1 歩先（木→火→土→金→水→木） |
| 相剋 `overcome` | `x+2` | 輪の 2 歩先（木→土→水→火→金→木） |
| `overcomeBy`／`generatedBy` | `x+3`／`x+4` | 輪の 3 歩先（x を剋す行）／4 歩先（x を生む行） |
| 関係 `relation` | `b−a` | 0 比和、1 a が b を生む、2 a が b を剋す、3 b が a を剋す、4 b が a を生む |
| 勝 `prevail`／負 `succumb` | | 五行の関係による選択。勝は相剋の組では剋す側、相生の組では生じられる側、同じ行ではその行。負は選ばれなかった方 |

一列の論理（`not` から `median` まで）と、差・反数・逆数・商は、このパッケージで足したもので、表の正本は [docs/OPERATIONS.md](docs/OPERATIONS.md) です。和・積・小・大・鏡映と、相生から勝・負までの輪の演算の定義は、[BiQuinaryDecimalistStructure の演算仕様](https://github.com/radiann-kswg/BiQuinaryDecimalistStructure/blob/main/docs/ARCHITECTURE.md)「五行・陰陽の論理演算」に従います。陰陽（2 値）と十進桁の繰り上がりは含みません。五行と数の割り当ては回路用のもので、伝統的な数と五行の対応とは一致しません。方位・季節・向きは読み方の一例で、それらを扱う関数や定数はありません。占術上の意味は主張しません。

## 使い方

### JavaScript (ES modules)

```sh
npm install git+https://github.com/radiann-kswg/quint-logic.git#v0.3.0
```

```js
import { TRUE, UNKNOWN, not, and, or, implies, divide } from '@radiann-kswg/quint-logic';
not(3);                 // 1
and(TRUE, UNKNOWN);     // 1 (UNKNOWN)
or(1, 3);               // 3
implies(4, 2);          // 2
divide(3, 2);           // 4: 2 × 4 = 3 (mod 5)
```

五行の名前の定数と、輪の演算も同じ値で使えます。

```js
import { WOOD, FIRE, EARTH, METAL, WATER, generate, overcome, mirror, add, relation, prevail } from '@radiann-kswg/quint-logic';
generate(WATER);        // 0 (WOOD)
overcome(WOOD);         // 2 (EARTH)
mirror(FIRE);           // 3 (METAL)
add(METAL, EARTH);      // 0 (WOOD)
relation(WOOD, EARTH);  // 2: 木が土を剋す
prevail(WOOD, METAL);   // 3 (METAL): 金が木を剋す
```

値は整数 `0`〜`4` で、`FALSE`・`UNKNOWN`・`INCONSISTENT`・`KNOWN`・`TRUE` と `WOOD`〜`WATER` はその定数です（どちらも 0〜4 の順）。それ以外の値は `RangeError` になります。`inverse(0)` と `divide(a, 0)` も `RangeError` です。独自の型は追加しません。

### Unity C#

Package Manager の **Install package from git URL** に次を入力します（[Unity公式手順](https://docs.unity3d.com/jp/current/Manual/upm-git.html)）。

```text
https://github.com/radiann-kswg/quint-logic.git?path=/unity#v0.3.0
```

```csharp
using Radiann.Logic;

Quint a = QuintTruth.Known.And(QuintTruth.Unknown); // Fire（1、UNKNOWN）
Quint q = Quint.Metal.Divide(Quint.Earth);          // Water（4: 3 ÷ 2）
Quint next = Quint.Water.Generate();                // Wood（0）
```

値の型は `enum Quint { Wood, Fire, Earth, Metal, Water }`（0〜4。要素の名前は五行から借りたもの）で、同じ値の定数 `QuintTruth.False`・`Unknown`・`Inconsistent`・`Known`・`True` もあります。`Quint` の拡張メソッドとして、一列の論理（`Not` / `And` / `Or` / `Nand` / `Nor` / `Xor` / `Xnor` / `Implies` / `ImpliesLukasiewicz` / `ImpliesGodel` / `AndLukasiewicz` / `OrLukasiewicz` / `AndWeak` / `OrWeak` / `Median`）、体の演算（`Add` / `Subtract` / `Negate` / `Multiply` / `Inverse` / `Divide`）、`Min` / `Max` / `Mirror`、輪の演算（`Generate` / `Overcome` / `OvercomeBy` / `GeneratedBy` / `Relation` / `Prevail` / `Succumb`）を用意しています。範囲外の値は `ArgumentOutOfRangeException`、`Wood`（0）の逆数と 0 での割り算は `DivideByZeroException` になります。

### C# (.NET)

`dotnet/Radiann.QuintLogic.csproj` は .NET Standard 2.0 向けのパッケージです。Unity 版と同じ `unity/Runtime/QuintLogic.cs` をビルドするので、API は Unity 版と同じです。

```sh
dotnet pack dotnet -c Release -o artifacts
dotnet add package Radiann.QuintLogic --source ./artifacts
```

リポジトリを手元に置く場合は、`ProjectReference` で `dotnet/Radiann.QuintLogic.csproj` を参照しても使えます。

### Claude Code プラグイン

このリポジトリは Claude Code のプラグイン兼マーケットプレイスでもあります。演算表、式の評価、上記3言語での使い方をまとめたスキル `quint-logic` が入ります。

```text
/plugin marketplace add radiann-kswg/quint-logic
/plugin install quint-logic@quint-logic
```

値は `0`〜`4`、`false`・`unknown`・`inconsistent`・`known`・`true`、`木`〜`水`、`wood`〜`water` のどれで書いてもかまいません。入れた後は `/quint-logic:quint-logic nand(a, b)` や `/quint-logic:quint-logic and(known, unknown)`、`/quint-logic:quint-logic 金 + 土` のように式を渡すと、結果や表を出します。式の評価には同梱の `skills/quint-logic/scripts/quint-eval.mjs`（Node.js 18 以上）を使います。

## テスト

`npm test`（式評価スクリプトのテストを含む）、および Windows で `powershell -NoProfile -File tests/Test-QuintLogic.ps1` を実行します。

## 図について

図は Claude Design で作図し、PNG に書き出したものです。図の一覧、対応する正本、色と線の約束は [docs/design/images/README.md](docs/design/images/README.md) にあります。2×5 符号と回路の図は [BiQuinaryDecimalistStructure](https://github.com/radiann-kswg/BiQuinaryDecimalistStructure) にあります。

[MIT License](LICENSE)
