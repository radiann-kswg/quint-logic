<a href="https://github.com/radiann-kswg/LustrousTechnica_Instrument"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/brand/LustrousTechnica-Instrument-light.svg"><img src="docs/brand/LustrousTechnica-Instrument.svg" alt="LustrousTechnica Instrument" width="64" align="right"></picture></a>

# Quint Logic

**0〜4 の 5 つの値で、論理演算（否定・連言・選言・含意など）と、5 で割った余りの四則を計算する、依存ライブラリなしの五値論理です。**

JavaScript・Python・Unity C#・.NET C#・Claude Code プラグインで使えます。三値論理の [trit-logic](https://github.com/radiann-kswg/trit-logic)、四値論理の [quadit-logic](https://github.com/radiann-kswg/quadit-logic)、六値論理の [sext-logic](https://github.com/radiann-kswg/sext-logic)、七値論理の [sept-logic](https://github.com/radiann-kswg/sept-logic)、平衡 n 進の算術の [balanced-radix](https://github.com/radiann-kswg/balanced-radix) の兄弟パッケージです。

## 5 つの値

| 値 | 先行する五値論理（Ferreira）の名前 | 五行の名前 |
| --- | --- | --- |
| 0 | 偽 `FALSE` | 木 `WOOD` |
| 1 | 未知 `UNKNOWN` | 火 `FIRE` |
| 2 | 矛盾 `INCONSISTENT` | 土 `EARTH` |
| 3 | 既知 `KNOWN` | 金 `METAL` |
| 4 | 真 `TRUE` | 水 `WATER` |

- 値は整数 `0`〜`4` です。どの名前も同じ値の定数で、混ぜて書けます。5 つの値が何を表すかは決めていません（Ferreira や五行の名前は、解釈の一例です）。
- 2 は値の並びの真ん中で、否定 `not` で動かない値は 2 だけです。0・2・4 だけを使うと、trit-logic の `false`・`null`・`true` と同じ表になります。

## まず試す

[Python](#python) はリポジトリ直下で `python -m pip install .` を実行し、`import quint_logic` で使えます。

```sh
npm install git+https://github.com/radiann-kswg/quint-logic.git#v0.5.0
```

```js
import { TRUE, UNKNOWN, not, and, or, implies, divide } from '@radiann-kswg/quint-logic';
not(3);             // 1: 4 − 3
and(TRUE, UNKNOWN); // 1 (UNKNOWN): 小さい方
or(1, 3);           // 3: 大きい方
implies(4, 2);      // 2: or(not(4), 2)
divide(3, 2);       // 4: 2 × 4 = 8 → 3
```

Unity C#・.NET・Claude Code プラグインでの入れ方は、下の「使い方」にあります。

## 演算の早見表

同じ 5 つの値でも、並べ方（見方）を変えると、その上で決まる演算が変わります。

| 見方 | 決め手 | 演算 |
| --- | --- | --- |
| 一列 | 0 < 1 < 2 < 3 < 4 の大小 | `not`・`and`・`or`・`nand`・`implies`・`median` ほか 13 個（Łukasiewicz・Gödel・Sugihara の含意、弱い連言・選言など） |
| 体 | 5 で割った余りの四則 | `add`・`subtract`・`negate`・`multiply`・`inverse`・`divide` |
| 輪 | 1 を足す向きの輪の上の歩数 | `generate`・`overcome`・`overcomeBy`・`generatedBy`・`relation`・`prevail`・`succumb` |

![同じ 5 つの値の 3 つの見方。一列（大小）、体（四則）、輪（歩数）と、それぞれに属する演算](docs/design/images/three_views.png)

`and`・`or` は一列の小さい方・大きい方で、`min`・`max` の別名です。quadit-logic の `and`・`or` は桁ごとの演算で、意味が違います。輪の演算の名前は五行から借りたもので、五行は値の読み方の一例です。

1 つずつの式と内容は下の「演算の一覧」、すべての表と出典は [docs/OPERATIONS.md](docs/OPERATIONS.md) にあります。

## 詳しく

見出しを押すと開きます。

<details>
<summary><b>値の名前と予約語</b>　言語ごとの定数、式評価で書ける語、範囲外の値</summary>

![値と名前の早見表。5 つの値それぞれの、JavaScript と C# の定数（先行する五値論理の名前・五行の名前）、式評価で書ける語。下に、同じ演算の 3 つの書き方と、式評価の記号と日本語名](docs/design/images/names.png)

#### 値の名前

| 値 | JavaScript の定数 | C# の定数 | 式評価で書ける語 |
| --- | --- | --- | --- |
| 0 | `FALSE`・`WOOD` | `QuintTruth.False`・`Quint.Wood` | `0`・`false`・`wood`・`木` |
| 1 | `UNKNOWN`・`FIRE` | `QuintTruth.Unknown`・`Quint.Fire` | `1`・`unknown`・`fire`・`火` |
| 2 | `INCONSISTENT`・`EARTH` | `QuintTruth.Inconsistent`・`Quint.Earth` | `2`・`inconsistent`・`earth`・`土` |
| 3 | `KNOWN`・`METAL` | `QuintTruth.Known`・`Quint.Metal` | `3`・`known`・`metal`・`金` |
| 4 | `TRUE`・`WATER` | `QuintTruth.True`・`Quint.Water` | `4`・`true`・`water`・`水` |

- JavaScript と Python の値は整数そのもので、独自の型は足していません。C# の型は `enum Quint { Wood, Fire, Earth, Metal, Water }`（要素の名前は五行から借りたもの）で、`QuintTruth` は同じ値の定数です。
- 式評価は、大文字と小文字を区別しません。値の語は変数の名前に使えないので、変数には a・b・c などを使います。
- `FALSE`〜`TRUE` は、Ferreira の論文の値の意味を英語にしたものです（下の「先行する五値論理との対応」）。

#### 演算の書き方

| | 書き方 | 例 |
| --- | --- | --- |
| JavaScript | 関数 | `and(KNOWN, UNKNOWN)` |
| C# | `Quint` の拡張メソッド。名前は JavaScript の関数名の先頭を大文字にしたもの | `QuintTruth.Known.And(QuintTruth.Unknown)` |
| 式評価 | 関数、記号、日本語名 | `and(known, unknown)`、`金 + 土`、`論理積(3, 1)` |

式評価だけで使える記号と日本語名は、次のとおりです。値の決まっていない変数は、3 つまで総当たりにして表で出します。

![式評価の流れ。金 + 土 * a を、語を値に直し（金 = 3、土 = 2、a は変数）、* を先に結ぶ木にして、a を 0〜4 で総当たりにした表。下に、divide(3, a) の a = 0 のマスが「—」になる表と、0 での割り算・範囲外の値で JavaScript・Python・C#・式評価がそれぞれ何を返すか](docs/design/images/eval.png)

| 記号（結び付きの強い順） | `a * b` | `a + b`・`a - b` |
| --- | --- | --- |
| 演算 | `multiply` | `add`・`subtract` |

| 日本語名 | 演算 |
| --- | --- |
| 否定・論理積・論理和・含意・中央値 | `not`・`and`・`or`・`implies`・`median` |
| 小・大・鏡映 | `min`・`max`・`mirror` |
| 和・差・積・商・反数・逆数 | `add`・`subtract`・`multiply`・`divide`・`negate`・`inverse` |
| 相生・相剋・関係・勝・負 | `generate`・`overcome`・`relation`・`prevail`・`succumb` |

#### 範囲外の値と、値の無い計算

| 場合 | JavaScript | C# | 式評価 |
| --- | --- | --- | --- |
| 0〜4 以外の値を渡す | `RangeError` | `ArgumentOutOfRangeException` | エラー |
| 0 の逆数、0 での割り算 | `RangeError` | `DivideByZeroException` | 表のマスが「—」（変数の無い式はエラー） |

</details>

<details>
<summary><b>一列の論理</b>　<code>not</code>・<code>and</code>・<code>or</code>・<code>nand</code>・<code>nor</code>・<code>xor</code> の表と例</summary>

5 つの値を 0 < 1 < 2 < 3 < 4 と一列に並べると、二値や三値と同じ形の論理演算になります。NOT は `4 − x`、AND は小さい方、OR は大きい方です。

![一列の論理。not の表と、and・or・nand・nor・xor の 5×5 の表](docs/design/images/chain_logic.png)

```js
import { not, and, or, nand, nor, xor, implies } from '@radiann-kswg/quint-logic';
nand(3, 1);    // 3: not(and(3, 1))
nor(3, 1);     // 1: not(or(3, 1))
xor(4, 1);     // 3: and(or(4, 1), nand(4, 1))
implies(3, 1); // 1: or(not(3), 1)
```

- `not`・`and`・`or` は、交換律・結合律・分配律・ド・モルガンの法則を満たします。3 つ以上の値をまとめるときにも使えます。
- `not`・`and`・`or` は、`mirror`・`min`・`max` の別名です。
- 図の中の数の横の漢字は、五行の名前です。読み方の一例として添えています。

</details>

<details>
<summary><b>含意と、ほかの体系の演算</b>　Kleene・Łukasiewicz・Gödel・Sugihara・Bochvar の五値版</summary>

![含意の 4 通り（implies・impliesLukasiewicz・impliesGodel・impliesSugihara）と、orLukasiewicz・andWeak の表](docs/design/images/chain_systems.png)

| 演算 | 体系 | 決め方 |
| --- | --- | --- |
| `implies` | Kleene 流 | `or(not(a), b)` |
| `impliesLukasiewicz` | Łukasiewicz（Ł₅） | a が b 以下なら 4。足りない分だけ 4 から下がる |
| `impliesGodel` | Gödel（G₅） | a が b 以下なら 4。そうでなければ b |
| `impliesSugihara` | Sugihara（RM₅） | a が b 以下なら `or(not(a), b)`。そうでなければ `and(not(a), b)` |
| `andLukasiewicz`・`orLukasiewicz` | Łukasiewicz（Ł₅） | 選言は 4 で止まる足し算。連言はその裏返し |
| `andWeak`・`orWeak` | Bochvar の形 | 2 が 1 つでもあれば 2。無ければ小さい方・大きい方 |
| `median` | | 3 つの値の真ん中 |

```js
import { implies, impliesLukasiewicz, impliesGodel, impliesSugihara } from '@radiann-kswg/quint-logic';
implies(3, 2);               // 2
impliesLukasiewicz(3, 2);    // 3
impliesGodel(3, 2);          // 2
impliesSugihara(3, 2);       // 1
```

`a ≤ b` のとき、`impliesLukasiewicz` と `impliesGodel` は 4 を返します。`impliesSugihara` は 2 以上を返します。0・2・4 だけを使うと、`impliesSugihara` は trit-logic の `impliesRM3` と同じ表になります。

</details>

<details>
<summary><b>先行する五値論理との対応</b>　Ferreira・Łukasiewicz・Gödel・Sugihara・Post</summary>

![先行する五値論理との対応。体系（Kleene 流・Ł₅・G₅・RM₅・P₅・Ferreira）ごとの否定・連言と選言・含意にあたる関数の表、値の読み替え（Ferreira の ff〜tt、Ł₅ の 0〜1）、否定の 3 通り、andWeak・orWeak が and・or と違う 4 マスずつ](docs/design/images/prior.png)

| 体系 | このパッケージでの書き方 |
| --- | --- |
| Ferreira（2004） | `not`・`and`・`or`、もう 1 組の連言・選言が `andWeak`・`orWeak`。値は `FALSE`・`UNKNOWN`・`INCONSISTENT`・`KNOWN`・`TRUE` |
| Kleene 流（一列の 5 値） | `not`・`and`・`or`・`implies` |
| Łukasiewicz（Ł₅） | `not`・`and`・`or`・`impliesLukasiewicz`・`andLukasiewicz`・`orLukasiewicz`。値 0・¼・½・¾・1 を 0〜4 と数える |
| Gödel（G₅） | `and`・`or`・`impliesGodel` |
| Sugihara（RM₅） | `not`・`and`・`or`・`impliesSugihara` |
| Post（P₅） | 巡回否定が `generatedBy`（1 を引く）、選言が `max` |

Ferreira の五値論理（[A five-valued logic and a system](https://journal.info.unlp.edu.ar/JCST/article/view/891), JCS&T 4(3), 2004）は、値を tt（真）・kk（知られている可能性があり、矛盾は無い）・ii（矛盾）・uu（未知）・ff（偽）の 5 つとします。これを 4・3・2・1・0 に当てると、論文の否定・連言・選言の表が、このパッケージの演算と一致します。テストで 1 マスずつ照合しています。

```js
import { TRUE, KNOWN, INCONSISTENT, UNKNOWN, FALSE, not, and, andWeak } from '@radiann-kswg/quint-logic';
not(TRUE);                    // 0 (FALSE)
and(KNOWN, UNKNOWN);          // 1 (UNKNOWN)
andWeak(INCONSISTENT, FALSE); // 2 (INCONSISTENT)
```

- 矛盾（2）は否定で動かない真ん中の値で、`andWeak`・`orWeak` では 1 つでもあれば結果が矛盾になります。
- 定数の名前は論文の値の意味を英語にしたもので、論文が定数名を定めているわけではありません。この割り当ても解釈の一例です。
- 入れていない五値論理と、その理由は [docs/OPERATIONS.md](docs/OPERATIONS.md)「採用していないもの」にあります。

</details>

<details>
<summary><b>体の演算</b>　5 で割った余りの四則。割り算ができる</summary>

5 が素数なので、0 以外の値には逆数があり、割り算ができます。4 つや 6 つの値ではできません。

![体の演算。multiply と divide の表、逆数の組、2 に何を掛けたら 1 になるかを 5 つ・4 つ・6 つの値で比べた表](docs/design/images/field.png)

```js
import { add, subtract, negate, multiply, inverse, divide } from '@radiann-kswg/quint-logic';
add(3, 4);      // 2: 3 + 4 = 7 → 2
subtract(1, 3); // 3: 1 − 3 = −2 → 3
negate(1);      // 4: 1 + 4 = 5 → 0
multiply(2, 3); // 1: 2 × 3 = 6 → 1
inverse(2);     // 3: 2 × 3 = 6 → 1
divide(3, 2);   // 4: 2 × 4 = 8 → 3
```

</details>

<details>
<summary><b>5 つの値だからこそ</b>　3 つや 4 つの値には無い形</summary>

![5 つの値だからこそ成り立つこと。1 歩ずつと 2 歩ずつの巡回、2 勝 2 敗の総当たり、2 を動かさない四半回転、2 つの演算から作れる関数の数](docs/design/images/only_five.png)

- 1 歩ずつ巡る輪も、2 歩ずつ巡る輪も、5 つすべてを通ります。違う 2 つの値の組は、1 歩違いの組と 2 歩違いの組にちょうど 5 組ずつ分かれます。
- どの値も 2 つに勝ち、2 つに負ける総当たり（勝 `prevail`・負 `succumb`）は、値の数が奇数のときだけ作れます。
- 2 を動かさない四半回転 `add(multiply(2, x), 3)` は 0→3→4→1→0 と巡り、2 回行うと `not` になります。三値論理には「2 回で NOT になる演算」はありません。
- `generate`（1 を足す）と `min` の 2 つを組み合わせると、5 つの値の上のどんな関数も作れます（Post の定理）。

詳しくは [docs/OPERATIONS.md](docs/OPERATIONS.md)「5 つの値だからこそ」にあります。

</details>

<details>
<summary><b>値の読み方（解釈の一例）</b>　偽から真への度合い、信号の強さ、五行・方位・向き</summary>

ここからは論理の外の読み方です。5 つの値を何かに当てると、演算がその何かの性質になる、という例です。値と演算の結果は、ここまでの章と同じです。

#### 一列の読み方

一列の論理が使うのは値の大小だけなので、小さい方から大きい方へ並ぶものなら何でも当てられます。

![一列の読み方。0〜4 に、偽から真への度合い（確実に偽〜確実に真）、Łukasiewicz の値（0・¼・½・¾・1）、信号の向きと強さ（IEEE 1164 の 0・L・Z・H・1）を重ねた表。下に、and(3, 1) = 1 は低い方、or(3, 1) = 3 は高い方、not(3) = 1 は 2 を軸に裏返すことを数直線で示す](docs/design/images/chain_readings.png)

| 値 | 偽から真への度合い | Łukasiewicz の値 | 信号の向きと強さ（IEEE 1164 の値） |
| --- | --- | --- | --- |
| 0 | 確実に偽 | 0 | `0` 強い 0 |
| 1 | おそらく偽 | ¼ | `L` 弱い 0 |
| 2 | 不明（中立） | ½ | `Z` ハイインピーダンス |
| 3 | おそらく真 | ¾ | `H` 弱い 1 |
| 4 | 確実に真 | 1 | `1` 強い 1 |

- 度合いの読み方では、`and` は確からしさの低い方、`or` は高い方を取り、`not` は確からしさを裏返します。値を 0・¼・½・¾・1 と書き直すと、`impliesLukasiewicz` などは Łukasiewicz の五値論理の式そのものになります。
- 信号の読み方で借りているのは、値の並びだけです。VHDL の IEEE 1164 は 9 つの値を持ち、その論理演算は `L` を 0、`H` を 1 として計算し（`not 'L'` は `'1'`）、`Z` を入れると `X` を返します。複数の出力をつないだときの解決（`Z` は相手に譲る）も、このパッケージにはありません。

#### 五行・方位・向きの読み方

どれも、「4 つの値があり、その間にもう 1 つの値がある」という形をしています。4 つに当たるのが 0・1・3・4、間に当たるのが 2 です。trit-logic の「真と偽の間に中庸がある」という読み方と、対になる形です。

| 値 | 五行の名前 | 四属性と土用 | 東西南北と中央 | 上下左右と未入力 |
| --- | --- | --- | --- | --- |
| 0 | 木 `WOOD` | 木（春） | 東 | 右 |
| 1 | 火 `FIRE` | 火（夏） | 南 | 下 |
| 2 | 土 `EARTH` | 土用（基底） | 中央 | 未入力 |
| 3 | 金 `METAL` | 金（秋） | 西 | 左 |
| 4 | 水 `WATER` | 水（冬） | 北 | 上 |

![解釈の一例。木・火・金・水を東・南・西・北に、土を中央に置いた配置と、土から見た 4 つの値との間柄](docs/design/images/four_and_center.png)

- **四属性と、基底の土用**: 木・火・金・水が春・夏・秋・冬に当たり、土は季節の変わり目の土用に当たります。相生 `generate` は木→火→土→金→水→木と進み、火から金へ移るところで土を通ります。土は 4 つの属性のそれぞれと違う間柄にあり、火に生じられ、金を生じ、木に剋され、水を剋します。
- **東西南北と中央**: 木・火・金・水を東・南・西・北に、土を中央に置きます（図は北が上）。相生は東・南・西・北の順に巡る輪で、南から西へ移るところだけ中央を通ります。向かい合う方角は相剋の組で、鏡映は中央を動かさず、東と北、南と西を入れ替えます。
- **上下左右と未入力**: 十字キーのように、4 つの向きと、どの向きも入っていない状態を当てます。図の東西南北をそのまま画面の向きに読み替えると、右が木、下が火、未入力が土、左が金、上が水です。鏡映は未入力を動かさず、右と上、下と左を入れ替えます。向かい合う向き（左右、上下）は相剋の組で、勝 `prevail` は左右では左、上下では上を返します。
- 演算は、土（未入力）もほかの値と同じ 1 つの値として計算します（`andWeak`・`orWeak` だけは、土が 1 つでもあれば土を返します）。和 `add` で相手を変えない値は木（0）で、土ではありません。
- 五行と数の割り当ては回路用のもので、伝統的な数と五行の対応とは一致しません。方位・季節・向きを扱う関数や定数はありません。占術上の意味は主張しません。

</details>

<details>
<summary><b>輪の演算（五行の名前による読み方）</b>　相生・相剋・鏡映・関係・勝・負</summary>

値を 1 を足す向きに輪に並べ、何歩離れているかで決まる演算です。関数の名前は五行から借りています。どの値から見ても同じ形になり、値の間に優劣はありません。土（2）が「間」にあるのは、一列に並べたときのことです。

```js
import { WOOD, FIRE, EARTH, METAL, WATER, generate, overcome, mirror, add, relation, prevail } from '@radiann-kswg/quint-logic';
generate(WATER);        // 0 (WOOD)
overcome(WOOD);         // 2 (EARTH)
mirror(FIRE);           // 3 (METAL)
add(METAL, EARTH);      // 0 (WOOD)
relation(WOOD, EARTH);  // 2: 木が土を剋す
prevail(WOOD, METAL);   // 3 (METAL): 金が木を剋す
```

#### 1 つの値から見た 4 つの相手

ある値から見た相手は「何歩先か」で決まります。1 歩先が生む行、2 歩先が剋す行、3 歩先が自分を剋す行、4 歩先が自分を生む行です。

![木を例にした 4 つの相手。実線が相生、破線が相剋](docs/design/images/four_neighbors.png)

#### 鏡映と関係

鏡映 `mirror`（一列の `not` と同じ）は、5 つの並びを土で折り返して、木と水、火と金を入れ替えます。関係 `relation(a, b)` は、a から b まで相生の向きに何歩かを数え、その歩数が 2 つの行の間柄を表します。

![鏡映の入れ替えと、関係の値 0〜4 の読み方](docs/design/images/mirror_relation.png)

十進の桁を `d = 5Y + X`（Y は陰陽、X は五行）と分けると、九の補数 `9 − d` は陰陽の反転と五行の鏡映になります。土の桁 2 と 7 は互いに入れ替わり、五行は土のままです。陰陽と桁はこのパッケージの外で、[BiQuinaryDecimalistStructure](https://github.com/radiann-kswg/BiQuinaryDecimalistStructure) が扱います。

#### 勝と負

勝 `prevail(a, b)` は、五行の関係で 2 つの行から 1 つを選びます。相剋の組では剋す側、相生の組では生じられる側、同じ行どうしではその行です。負 `succumb(a, b)` は選ばれなかった方を返します。

![勝 prevail(a, b) の表と 3 つの決まり](docs/design/images/prevail.png)

どの行も、ほかの 4 つのうち 2 つに勝ち、2 つに負けます。いちばん強い行が無いため、勝と負は結合律を満たしません。3 つ以上の値をまとめるときは、一列の `and`・`or` が向いています。

#### 二値の演算は 2 つに分かれる

二値の NOT・XOR・AND は、五値ではそれぞれ相生と鏡映、和と関係、積と小の 2 つに分かれます。

![二値の NOT・XOR・AND と、五値で対応する 2 つずつの演算](docs/design/images/binary_split.png)

</details>

<details>
<summary><b>演算の一覧</b>　すべての演算の式と内容</summary>

| 演算 | 式 | 内容 |
| --- | --- | --- |
| `not`／`and`／`or` | `4−x`／小／大 | 一列の論理の否定・連言・選言。`mirror`・`min`・`max` の別名 |
| `nand`／`nor`／`xor`／`xnor` | | `not(and)`／`not(or)`／`and(or(a, b), nand(a, b))`／`not(xor)` |
| `implies` | `max(4−a, b)` | Kleene 流の含意 |
| `impliesLukasiewicz`／`impliesGodel` | `min(4, 4−a+b)`／`a≤b` なら 4、ほかは `b` | Łukasiewicz・Gödel の含意 |
| `impliesSugihara` | `a≤b` なら `max(4−a, b)`、ほかは `min(4−a, b)` | 5 要素の Sugihara 鎖（RM₅）の含意 |
| `andLukasiewicz`／`orLukasiewicz` | `max(0, a+b−4)`／`min(4, a+b)` | Łukasiewicz の強い連言・選言。選言は 4 で止まる足し算 |
| `andWeak`／`orWeak` | | 2 が 1 つでもあれば 2、無ければ小／大 |
| `median` | | 3 つの値の真ん中 |
| 和 `add`／差 `subtract`／反数 `negate` | `a+b`／`a−b`／`−x` | 5 で割った余り |
| 積 `multiply` | `a·b` | 5 で割った余り |
| 逆数 `inverse`／商 `divide` | `x⁻¹`／`a·b⁻¹` | 0 の逆数と、0 での割り算は無い |
| 小 `min`／大 `max` | | 数値の順序 `0<1<2<3<4` による |
| 鏡映 `mirror` | `4−x` | 2 を軸に 0 と 4、1 と 3 を入れ替える |
| 相生 `generate` | `x+1` | 輪の 1 歩先（木→火→土→金→水→木） |
| 相剋 `overcome` | `x+2` | 輪の 2 歩先（木→土→水→火→金→木） |
| `overcomeBy`／`generatedBy` | `x+3`／`x+4` | 輪の 3 歩先（x を剋す行）／4 歩先（x を生む行） |
| 関係 `relation` | `b−a` | 0 比和、1 a が b を生む、2 a が b を剋す、3 b が a を剋す、4 b が a を生む |
| 勝 `prevail`／負 `succumb` | | 勝は相剋の組では剋す側、相生の組では生じられる側、同じ行ではその行。負は選ばれなかった方 |

- 一列の論理（`not` から `median` まで）と、差・反数・逆数・商の表の正本は [docs/OPERATIONS.md](docs/OPERATIONS.md) です。
- 和・積・小・大・鏡映と、相生から勝・負までの輪の演算の定義は、[BiQuinaryDecimalistStructure の演算仕様](https://github.com/radiann-kswg/BiQuinaryDecimalistStructure/blob/main/docs/ARCHITECTURE.md)「五行・陰陽の論理演算」に従います。陰陽（2 値）と十進桁の繰り上がりは含みません。

</details>

<details>
<summary><b>使い方</b>　JavaScript／Python／Unity C#／.NET／Claude Code プラグイン</summary>

![1 つの表を 3 つの言語と 5 つの入口から使う図。正本の docs/OPERATIONS.md から、JavaScript の実装 js/quint.js（npm・Claude Code プラグイン）、Python の実装 python/quint_logic.py（import quint_logic、L.divide(1, 3) は 2）、C# の実装 unity/Runtime/QuintLogic.cs（Unity・.NET）に分かれ、それぞれを npm test、python -m unittest、tests/Test-QuintLogic.ps1 が確かめる。下に 5 つの入口の入れ方の表](docs/design/images/use.png)

#### Python

Python 3.10 以上で、リポジトリ直下から `python -m pip install .` で導入します。[実装](python/quint_logic.py)の実行には標準ライブラリだけを使います。

```python
import quint_logic as L

assert L.and_(2, 0) == 0
assert L.divide(1, 3) == 2
```

値は整数 0〜4。`divide` は法 5 の体の商です。

| 項目 | Python での扱い |
| --- | --- |
| 論理演算の予約語 | `and_`・`or_`・`not_` |
| 関数名 | snake_case（`andWeak → and_weak`） |
| 整数以外（`bool` を含む） | `TypeError` |
| 範囲外の値 | `ValueError` |
| 0 での除算 | `ZeroDivisionError` |

リポジトリ直下で `python -m unittest discover -s tests` を実行します。Node.js があるときは、JavaScript の全公開関数について値の全組み合わせも照合します。[位取りの例](cheatsheat/examples/radix.py)はパッケージに含めません。

#### JavaScript (ES modules)

導入と例は、上の「まず試す」のとおりです。

#### Unity C#

Package Manager の **Install package from git URL** に次を入力します（[Unity 公式手順](https://docs.unity3d.com/jp/current/Manual/upm-git.html)）。

```text
https://github.com/radiann-kswg/quint-logic.git?path=/unity#v0.5.0
```

```csharp
using RadianN.Logic;

Quint a = QuintTruth.Known.And(QuintTruth.Unknown); // Fire（1、Unknown）
Quint q = Quint.Metal.Divide(Quint.Earth);          // Water（4: 3 ÷ 2）
Quint next = Quint.Water.Generate();                // Wood（0）
```

演算は `Quint` の拡張メソッドで、名前は JavaScript の関数名の先頭を大文字にしたものです（`impliesGodel` → `ImpliesGodel`）。
名前空間は 0.4.0 で `Radiann.Logic` から `RadianN.Logic` に改めました。前の版から上げるときは `using` を書き換えてください。

#### C# (.NET)

`dotnet/RadianN.QuintLogic.csproj` は .NET Standard 2.0 向けのパッケージです。Unity 版と同じ `unity/Runtime/QuintLogic.cs` をビルドするので、API は Unity 版と同じです。

```sh
dotnet pack dotnet -c Release -o artifacts
dotnet add package RadianN.QuintLogic --source ./artifacts
```

リポジトリを手元に置く場合は、`ProjectReference` で `dotnet/RadianN.QuintLogic.csproj` を参照しても使えます。

#### Claude Code プラグイン

このリポジトリは Claude Code のプラグイン兼マーケットプレイスでもあります。演算表、式の評価、JavaScript・Python・C# での使い方をまとめたスキル `quint-logic` が入ります。

```text
/plugin marketplace add radiann-kswg/quint-logic
/plugin install quint-logic@quint-logic
```

入れた後は、式を渡すと結果や表を出します。式の評価には、同梱の `skills/quint-logic/scripts/quint-eval.mjs`（Node.js 18 以上）を使います。

```text
/quint-logic:quint-logic nand(a, b)
/quint-logic:quint-logic and(known, unknown)
/quint-logic:quint-logic 金 + 土
```

</details>

<details>
<summary><b>応用例（5 進の桁）</b>　定数での割り算、多重集合、Gray・Morton、先読み加算など 6 系統</summary>

[cheatsheat/](cheatsheat/README.md) に、0〜4 の桁を位取りの整数・個数・ビットの組・座標・記号として読む計算例が 6 つあります。パッケージに含まれない例のコードで、本体の演算は使いません。

![3 で割る商を、積の上位 2 桁から読む。5 進の筆算 3 行と、右 3 桁 L を 3 倍した二度目の積の上位 2 桁が余りになる例（n = 4 で 133₅ × 3 = 01│004）、0〜24 の上位 2 桁、範囲と桁数を変えたときの反例、体の divide との違い](docs/design/images/cheatsheat_division.png)

- 本体の `divide(1, 3)` は 5 で割った余りの体の商で `2` ですが、整数の 1 ÷ 3 の商は 0 です。応用例は上位の桁を捨てない、多桁の整数の計算です。
- 3 で割る商は、`n × 132`（5 進。十進の 42）の右 3 桁を落とした残りです。0〜24 の全件で正しく、範囲を広げると n = 125 で外れます。
- ほかの 5 つは、上限 4 の多重集合、ガード付きのワード内並列比較、反射 Gray 符号と Morton 順、記号列の rank・select とトライ、桁上げの先読みです。

[桁和 4 を保つ 15 通りの配分](cheatsheat/README.md#fixed-sum)を、`004` から `400` まで 1 単位ずつ移す順に並べます。先頭へ戻すと 4 単位が動くので、末尾で止めます。

[Morton 順で地図の 4 マスを探す例](cheatsheat/README.md#morton-range)では、5 進の区画の角をまたぐと、両隅の番号を含む 127 個のうち 123 個が範囲外になります。

```sh
node cheatsheat/examples/demo.mjs
node --test cheatsheat/tests/radix.test.mjs
```

どれも二値の CPU で動く JavaScript・Python・C#（[csharp/QuintRadix.cs](cheatsheat/csharp/QuintRadix.cs)、Unity・.NET 両用の見本でパッケージには入れていません）で、別の数え方と突き合わせています。5 値の信号で動く回路の動作と処理の速さは確かめていません。系統ごとの根拠と確かめていないことは [cheatsheat/README.md](cheatsheat/README.md) の「根拠の強さと、確かめていないこと」にあります。

</details>

<details>
<summary><b>テストと図</b>　確かめ方、図の作り方</summary>

- テスト: `npm test`（式評価スクリプトと、この README の例の確認を含む）と、Windows で `powershell -NoProfile -File tests/Test-QuintLogic.ps1` を実行します。`npm test` と `.ps1` には応用例（[cheatsheat/](cheatsheat/README.md)）の JavaScript 版と C# 版のテストも入っています。
- 図: Claude Design で作図し、PNG に書き出したものです。表のマスは `js/quint.js` の実行結果です。図の一覧、対応する正本、色と線の約束は [docs/design/images/README.md](docs/design/images/README.md) にあります。2×5 符号と回路の図は [BiQuinaryDecimalistStructure](https://github.com/radiann-kswg/BiQuinaryDecimalistStructure) にあります。

</details>

## ライセンス

[MIT License](LICENSE)。`SOUL.md`（開発時の会話のペルソナ）だけは MIT License の対象外で、条件は [ROLEPLAY-LICENSE.md](ROLEPLAY-LICENSE.md) にあります。

ラストラステクニカ・インストゥルメントのロゴ（[`docs/brand/`](docs/brand/README.md)）はこのリポジトリの MIT License の対象に含まず、[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.ja) で提供します。
