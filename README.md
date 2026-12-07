# Quint Logic

**五行（木・火・土・金・水）を 0〜4 の 5 つの値として扱い、相生や相剋といった関係を足し算と引き算で求める、依存ライブラリなしの五値論理です。**

JavaScript、Unity C#、.NET C# で使えます。
値は相生順に 0〜4 で、演算はすべて 5 で割った余り（mod 5）の計算です。三値論理の [trit-logic](https://github.com/radiann-kswg/trit-logic) と対になるパッケージです。

## 1 つの行から見た 4 つの相手

五行を相生の順に輪に並べると、ある行から見た相手は「何歩先か」で決まります。1 歩先が生む行、2 歩先が剋す行、3 歩先が自分を剋す行、4 歩先が自分を生む行です。どの行から見ても同じ形になります。

![図1　木を例にした 4 つの相手。実線が相生、破線が相剋](docs/design/images/four_neighbors.png)

## 鏡映と関係

鏡映 `mirror` は、5 つの並びを土で折り返して、木と水、火と金を入れ替えます。関係 `relation(a, b)` は、a から b まで相生の向きに何歩かを数え、その歩数が 2 つの行の間柄を表します。

![図2　鏡映の入れ替えと、関係の値 0〜4 の読み方](docs/design/images/mirror_relation.png)

## 勝と負

勝 `prevail(a, b)` は、五行の関係で 2 つの行から 1 つを選びます。相剋の組では剋す側、相生の組では生じられる側、同じ行どうしではその行です。負 `succumb(a, b)` は選ばれなかった方を返します。

![図3　勝 prevail(a, b) の表と 3 つの決まり](docs/design/images/prevail.png)

どの行も、ほかの 4 つのうち 2 つに勝ち、2 つに負けます。いちばん強い行が無いため、勝と負は結合律を満たしません。

## 二値の演算は 2 つに分かれる

二値の NOT・XOR・AND は、五行ではそれぞれ相生と鏡映、和と関係、積と小の 2 つに分かれます。

![図4　二値の NOT・XOR・AND と、五行で対応する 2 つずつの演算](docs/design/images/binary_split.png)

## 演算の一覧

| 演算 | 式 | 内容 |
| --- | --- | --- |
| 相生 `generate` | `x+1` | x が生む行（木→火→土→金→水→木） |
| 相剋 `overcome` | `x+2` | x が剋す行（木→土→水→火→金→木） |
| `overcomeBy`／`generatedBy` | `x+3`／`x+4` | x を剋す行／x を生む行 |
| 鏡映 `mirror` | `4−x` | 土を軸に木と水、火と金を入れ替える |
| 和 `add` | `a+b` | |
| 関係 `relation` | `b−a` | 0 比和、1 a が b を生む、2 a が b を剋す、3 b が a を剋す、4 b が a を生む |
| 積 `multiply` | `a·b` | |
| 小 `min`／大 `max` | | 数値の順序 `0<1<2<3<4` によるもので、五行上の意味は持たない |
| 勝 `prevail`／負 `succumb` | | 五行の関係による選択。勝は相剋の組では剋す側、相生の組では生じられる側、同じ行ではその行。負は選ばれなかった方 |

演算の定義は [BiQuinaryDecimalistStructure の演算仕様](https://github.com/radiann-kswg/BiQuinaryDecimalistStructure/blob/main/docs/ARCHITECTURE.md)「五行・陰陽の論理演算」に従います。勝・負はその仕様にまだ無く、このパッケージで定めた演算です。陰陽（2 値）と十進桁の繰り上がりは含みません。数への割り当ては回路用のもので、伝統的な数と五行の対応とは一致せず、占術上の意味は主張しません。

## 使い方

### JavaScript (ES modules)

```sh
npm install git+https://github.com/radiann-kswg/quint-logic.git#v0.1.0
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

値は整数 `0`〜`4` で、`WOOD`〜`WATER` はその定数です。それ以外の値は `RangeError` になります。独自の型は追加しません。

### Unity C#

Package Manager の **Install package from git URL** に次を入力します（[Unity公式手順](https://docs.unity3d.com/jp/current/Manual/upm-git.html)）。

```text
https://github.com/radiann-kswg/quint-logic.git?path=/unity#v0.1.0
```

```csharp
using Radiann.Logic;

Quint next = Quint.Water.Generate();               // Wood
Quint relation = Quint.Wood.Relation(Quint.Earth); // Earth（2: 木が土を剋す）
```

`enum Quint { Wood, Fire, Earth, Metal, Water }` と、その拡張メソッド `Generate` / `Overcome` / `OvercomeBy` / `GeneratedBy` / `Mirror` / `Add` / `Relation` / `Multiply` / `Min` / `Max` / `Prevail` / `Succumb` を用意しています。範囲外の値は `ArgumentOutOfRangeException` になります。

### C# (.NET)

`dotnet/Radiann.QuintLogic.csproj` は .NET Standard 2.0 向けのパッケージです。Unity 版と同じ `unity/Runtime/QuintLogic.cs` をビルドするので、API は Unity 版と同じです。

```sh
dotnet pack dotnet -c Release -o artifacts
dotnet add package Radiann.QuintLogic --source ./artifacts
```

リポジトリを手元に置く場合は、`ProjectReference` で `dotnet/Radiann.QuintLogic.csproj` を参照しても使えます。

### Claude Code プラグイン

このリポジトリは Claude Code のプラグイン兼マーケットプレイスでもあります。演算表、五行の式の評価、上記3言語での使い方をまとめたスキル `quint-logic` が入ります。

```text
/plugin marketplace add radiann-kswg/quint-logic
/plugin install quint-logic@quint-logic
```

入れた後は `/quint-logic:quint-logic 金 + 土` や `/quint-logic:quint-logic relation(a, b) a=木` のように式を渡すと、結果や表を出します。式の評価には同梱の `skills/quint-logic/scripts/quint-eval.mjs`（Node.js 18 以上）を使います。

## テスト

`npm test`（式評価スクリプトのテストを含む）、および Windows で `powershell -NoProfile -File tests/Test-QuintLogic.ps1` を実行します。

## 図について

図は Claude Design で作図し、PNG に書き出したものです。図の一覧、対応する正本、色と線の約束は [docs/design/images/README.md](docs/design/images/README.md) にあります。2×5 符号と回路の図は [BiQuinaryDecimalistStructure](https://github.com/radiann-kswg/BiQuinaryDecimalistStructure) にあります。

[MIT License](LICENSE)
