# 5 進の応用例（cheatsheat）

**0〜4 の桁を、位取りの整数・個数・ビットの組・座標・記号として読み替える 6 つの計算例です。どれも二値の CPU で動く JavaScript・Python・C#（Unity・.NET）で、別の数え方と突き合わせています。5 値の信号で動く回路の動作と、処理の速さは確かめていません。**

![桁の意味を変えて使う 6 つの応用。整数の乗除算、多重集合、ワード内並列の比較、Gray 符号・Morton 順、記号列とトライ、桁上げの先読みの計算例と、全数照合の件数、根拠の種類](../docs/design/images/cheatsheat_families.png)

ここの桁は、[本体](../README.md)の値と同じ 0〜4 ですが、演算は別物です。本体の `multiply(3, 4) = 2`・`divide(1, 3) = 2` は 5 で割った余りの体の積と商で、整数の 1 ÷ 3 の商は 0 です。ここでは上位の桁を捨てずに、多桁の整数として掛け算・割り算をします。本体の [実装](../js/quint.js) と [演算表](../docs/OPERATIONS.md) は使いません（違いを確かめるテストだけが本体を読みます）。

## まず試す

### Python

リポジトリ直下で [radix.py](examples/radix.py) を読み込む。Python 3.10 以上の標準ライブラリのみを使う。桁列は上位から並べたリストまたはタプルで、各桁は 0〜4 の整数とする。

```python
from cheatsheat.examples import radix as r

result = r.high(4)
assert (result.q, result.r, r.direct(4)) == (1, 1, 1)
assert r.prefix([4], [0], 1) == [1, 0]
```

`python -m unittest discover -s tests -p test_radix.py` で[応用例のテスト](../tests/test_radix.py)を実行する。固定除算は全入力、先読み加算は 3 桁の全組と入力キャリー 2 通り、Morton 順は全点と代表的な長方形を照合する。

### JavaScript と C#

リポジトリ直下で実行します。追加のインストールは要りません。JavaScript のテスト 12 件は Node.js 24.16.0 と 22.23.5 で、C# の同じ 12 件は Windows PowerShell 5.1（.NET Framework）と .NET 10 で通っています。

```sh
node cheatsheat/examples/demo.mjs
node --test cheatsheat/tests/radix.test.mjs
powershell -NoProfile -File cheatsheat/tests/Test-QuintRadix.ps1
dotnet run --project cheatsheat/tests/QuintRadix.Tests.csproj
```

| ファイル | 中身 |
|---|---|
| [examples/radix.mjs](examples/radix.mjs) | 6 系統の計算式。単独で動き、本体を読みません |
| [examples/demo.mjs](examples/demo.mjs) | 下の表と同じ例を表示します |
| [tests/radix.test.mjs](tests/radix.test.mjs) | 全数照合。本体の `multiply`・`divide` との違いも確かめます |
| [csharp/QuintRadix.cs](csharp/QuintRadix.cs) | `radix.mjs` と同じ計算の C# 版（`RadianN.Cheatsheat.QuintRadix`）。Unity・.NET Standard 2.0 で通る C# 5 の書き方です。パッケージには入れていない見本です |
| [tests/QuintRadixTests.cs](tests/QuintRadixTests.cs) | `radix.test.mjs` と同じ 12 件の全数照合の C# 版。[Test-QuintRadix.ps1](tests/Test-QuintRadix.ps1)（Add-Type）と [QuintRadix.Tests.csproj](tests/QuintRadix.Tests.csproj)（dotnet run）の両方がこの 1 本を使います |

| 場合 | JavaScript | C# |
| --- | --- | --- |
| 値の型 | `BigInt` | `BigInteger` |
| 添字・桁数・長さの型 | 小さい整数（`Number`） | `int` |
| 範囲外の値・桁・添字 | `RangeError` | `ArgumentOutOfRangeException` |
| BigInt 以外の桁、穴のある配列 | `RangeError` | （型で防がれる） |
| 配列の代わりに `null` | `RangeError` | `ArgumentNullException` |
| 長さの違い | `RangeError` | `ArgumentException` |

JavaScript のテストは `npm test` に、C# のテストは `tests/Test-QuintLogic.ps1` にも入っています。上のコマンドは応用例だけを確かめるときに使います。

<a id="fixed-divmod"></a>

## 1. 3 で割る商を、積の上位 2 桁から読む

![3 で割る商を、積の上位 2 桁から読む。5 進の筆算 3 行と、右 3 桁 L を 3 倍した二度目の積の上位 2 桁が余りになる例（n = 4 で 133₅ × 3 = 01│004）、0〜24 の上位 2 桁、範囲と桁数を変えたときの反例、体の divide との違い](../docs/design/images/cheatsheat_division.png)

式の定数は十進。符号なし 2 桁、`n = 0…24`、`y = 3`。各桁は 0〜4。平衡桁や 1-of-5 符号への変換は行わない。

1. `B = 5^3 = 125`、`x = ceil(B/y) = 42` とする。`n×x` を丸めず 5 桁確保する。
2. 右 3 桁を落とし、残りを商 q とする。`e = xy−B = 1` なので `Ne = 24 < 125`。誤差 `ne/(yB)` は次の整数までの最小距離 `1/y` より小さい。補正は不要。
3. 余りは `r = n−qy`。同じ条件なら下位桁 L だけでも `floor(Ly/B) = r` となる。実際 `Ly = rB + ne`。最近整数へは `2r ≥ y` のときだけ 1 を足す（丁度半分は上）。定数 `11`（5 進）倍なら 1 桁左へ送り元の数を足す。最大入力を幅 2 桁のまま処理すると桁があふれる。

**下位から余りを読む例**　`4 × 42 = 01│133₅`。左の `01` が商 1。右の 3 桁だけを使い、`133₅ × 3 = 01│004₅` の左から余り 1 を読む。添字のない数は十進。

最初の積は `W = 5` 桁。二度目の積は最大 273 で 4 桁必要。デモでは先頭に 0 を補って 5 桁にそろえる。右から `k = 3` 桁の位置でどちらも区切る。
`direct(n)`（C# は `Direct`）は下位から求め、`high(n).r`（`High(n).R`）は商から引き算する。`Ne ≥ B` では直接法を使わず、商が合うと別途確かめた場合だけ引き算を使う。

2 × 132 と 3 × 132 の間で商が 0 から 1 に変わる。下表は中央列だけが 5 進。`│` は読み取り位置を示す。

| n | 入力 × 乗数 = 上位│下位 | 商 | 余り |
|---:|:---|---:|---:|
| 0 | `00 × 132 = 00│000` | 0 | 0 |
| 2 | `02 × 132 = 00│314` | 0 | 2 |
| 3 | `03 × 132 = 01│001` | 1 | 0 |
| 5 | `10 × 132 = 01│320` | 1 | 2 |
| 6 | `11 × 132 = 02│002` | 2 | 0 |
| 8 | `13 × 132 = 02│321` | 2 | 2 |
| 9 | `14 × 132 = 03│003` | 3 | 0 |
| 11 | `21 × 132 = 03│322` | 3 | 2 |
| 12 | `22 × 132 = 04│004` | 4 | 0 |
| 14 | `24 × 132 = 04│323` | 4 | 2 |
| 15 | `30 × 132 = 10│010` | 5 | 0 |
| 17 | `32 × 132 = 10│324` | 5 | 2 |
| 18 | `33 × 132 = 11│011` | 6 | 0 |
| 20 | `40 × 132 = 11│330` | 6 | 2 |
| 21 | `41 × 132 = 12│012` | 7 | 0 |
| 23 | `43 × 132 = 12│331` | 7 | 2 |
| 24 | `44 × 132 = 13│013` | 8 | 0 |

**範囲を変えるとき**　入力と積の幅を広げて同じ式を使うと、商の最初の不一致は n=125（42、正解 41）。下位を 2 桁だけ落とす設定で乗数を 9 に選び直すと n=14 で商が 5 になる（正しい商は 4）。

**十分条件の限界**　N=22、y=12、B=125、x=11 に変えると Ne=154。商は全件一致するが、n=18 の直接余りは 7（正解 6）。このときは商から余りを引き戻せる。

## 2〜6. 桁の意味を変えて比べる

| 用途 | 計算例と線形走査との違い | 境界と確認方法 |
|---|---|---|
| 2 多重集合 | 要素別に最大 4 個まで数える。個数 4 と 1 の共通は 1、差は 3、前者の上限に対する補は 0。計数列 `401` の総数は 5。個々のコピーを並べず min・引き算で求める。 | 25 対をコピーの列挙と比較。任意の部分集合には 32 状態が要るため、5 状態の 1 桁には入らない。 |
| 3 ワード内並列 | 1 桁に 3 ビットとガード 1 ビット。各ガードを立てた X から Y を引き、ガードが残る桁が X≥Y。Y を各桁 1 にして非ゼロを数える。`401` と `111` の比較は真・偽・真。 | ガードなしでは下位の 0−1 が上位に借りる。3 ビットの未使用符号は 5・6・7（拒否）。3 レーン全 15,625 対を比較。 |
| 4 反射 Gray | 上位で確定した Gray 桁の和が奇数なら次桁を 4−a に反転。`401` → `401`。3 桁全 125 語を再帰生成と突き合わせて復号。 | 連続する 124 対は 1 桁が ±1。末尾から先頭は 3 桁が各 4 変わる。通常の差で ±1 にはならない。 |
| 4 Morton 順 | x の桁を下から偶数位、y を奇数位へ。5×5 区画を各段で x+b·y の順に選ぶ。座標 (01,10) は 1001。 | 2 桁座標 625 点で往復。最下位区画で (4,0) の次は (0,1)。格子上で常に隣接するとは限らない。 |
| 5 記号列 | 5 種の記号ごとに位置列を作る。`401` の rank(1,3)=1、select(1,0)=2。前者は [0,i) の個数を二分探索し、後者は 0 始まりの出現番号で直接参照。 | 該当しなければ select は −1。空列と 3 桁全列で線形走査に照合。位置列には木を使わず、記憶は二値。 |
| 5 トライ | 1 桁を枝とする最大 5 分岐の木。01・02・10 のうち先頭が 0 の語は 2 個。接頭辞の長さだけ枝をたどり、節点の通過数を返す。 | 空接頭辞は全件、重複はその回数だけ数える。枝がなければ 0。全接頭辞を線形走査と比較。 |
| 6 先読み加算 | 局所和 s が 5 以上なら生成 G、4 なら伝播 P。上位 H と下位 L を `(GH ∨ PH·GL, PH·PL)` で結合。`444 + 000 + 1 = 1000`。 | 2 項と 0/1 の入力キャリーで全 31250 件をリップル・整数和と比較。冗長桁、3 項加算、GF(2) 多項式積には適用しない。 |

3〜7 進の同じ検査と採用例は、[2〜7 進の比較表と調査資料](https://github.com/radiann-kswg/bit-logic-cheatsheat/blob/main/docs/radix.md) にまとめてあります。

<a id="fixed-sum"></a>

### 多重集合と反射 Gray　桁和 4 を保って 1 単位ずつ移す

3 種類の個数を左・中央・右の桁に書き、合計 4 を配り直す。各桁は 0〜4。固定するのは整数の桁和で、位取りで読んだ値や非ゼロ桁数は変わってよい。

![桁和 4 の 15 語を三角形に並べ、004 から 400 までの 14 回の移動を矢印で示す。先頭へ戻すと L1 は 8](../docs/design/images/fixed_sum.png)

先頭桁を 0 から昇順に取り、残りの桁を再帰的に並べる。先頭桁が奇数のときだけ、残りの並びを逆にする。こうして得た反射 Gray 順の全 125 語から、桁和 4 の **15 語**を残す。最初の 6 語は `004 → 013 → 022 → 031 → 040 → 130`。

- 連続する 14 対はすべて、ある桁が 1 増え、別の桁が 1 減る。1 桁だけ変えると合計も変わるため、変更桁数と L1 距離（各桁の差の絶対値の和）はともに最小の 2 になる。
- **400 で停止する。** `400 → 004` の L1 は 8。この順の両端についての反例であり、別の順で周回できるかは扱わない。
- 桁和 0 なら `000`、最大の 12 なら `444` だけで、移動は 0 回。負の桁和や 12 を超える桁和には該当する語がない。

`040 → 130` で非ゼロ桁数は 1 から 2 に増える。`004` と `144` の桁和は 5 で割るとともに余り 4 だが、整数では 4 と 9 なので `144` は除く。五値論理や体の演算は使わない。

リポジトリ直下で `node cheatsheat/examples/demo.mjs` を実行すると全順序と折返しの差を表示する。[JavaScript](examples/radix.mjs) の `fixedSum(4n)`、[Python](examples/radix.py) の `fixed_sum(4)`、[C#](csharp/QuintRadix.cs) の `FixedSum(4)` は、数値順の各順位を既存の Gray 符号に変換してから絞り込む。二値 CPU 上で 3 桁を確かめる教材用の全走査で、物理回路や処理速度は未検証。

[Vajnovszki・Vernay の命題 1(ii) と定理 1](https://v.vincent.u-bourgogne.fr/0ABS/0ART/bound_comp_rev2.pdf#page=5) を固定和に適用した。上の件数と順序は[全数テスト](tests/radix.test.mjs)で再帰生成と照合する。[二進の 3 灯固定との比較](https://github.com/radiann-kswg/bit-logic-cheatsheat/blob/main/docs/radix.md#fixed-sum)

<a id="morton-range"></a>

### Morton 順で地図の 4 マスを探す

各軸で `04₅` から `10₅` へ繰り上がる 2×2 マスは、4 つの別々の 5×5 区画に入る。上位から `y₁ x₁ y₀ x₀` と並べると、キーは `0044₅`、`0140₅`、`1004₅`、`1100₅`（十進で 24、45、129、150）。**24〜150 の両端を含めた 127 個のうち、123 個は範囲外**になる。

`mortonRanges(4n, 4n, 5n, 5n)`（C# は `QuintRadix.MortonRanges(4, 4, 5, 5)`）は上の 4 点を 1 点ずつの区間で返す。引数は `(x0, y0, x1, y1)`、各軸 2 桁（十進 0〜24）の整数で両端を含む。下限が上限を超える入力は拒否する。交わる区画だけを番号順にたどり、丸ごと入る区画をまとめ、連続するキーを `[先頭, 末尾]` の配列にして返す。25×25 の格子で 2×2 の全 576 か所と、端点を 0、4、5、24 から選ぶ 100 長方形を全点の復号と照合した。

[Tropf・Herzog の図9](https://www.vision-tools.com/h-tropf/multidimensionalrangequery.pdf#page=4)（2026-12-15 確認）は二進の探索木で候補を絞る例。ここでの 5 進の区間分割は独自の応用。

## 根拠の強さと、確かめていないこと

比較表の 5 進の行にある資料と、そこで確かめられなかったことです。種類は比較表と同じ言葉で、**実装**は公開コード、**報告**は著者による実験、**案**は論文・特許の設計やシミュレーション、**式**は一般の定義・定理を 5 進に当てはめたものです。

| 系統 | 種類と資料 | 確かめていないこと |
|---|---|---|
| 1 整数の乗除算 | 式: Lemire ほかの定理 1・2（商と余りの条件）。案: Lablans の特許公開 [0097]（1 桁の定数倍） | 5 値の素子でこの割り算をする回路と製品。Lablans の [0089] は 2 倍の写像を「非可逆」と書くが、5 で割った余りの 2 倍は 0, 2, 4, 1, 3 と相異なり、整数の計算と合わない（調査記録による） |
| 2 多重集合 | 式: Girish・John §2 の上限付き多重集合を上限 4 で使う | 専用のハードウェア |
| 3 ワード内並列 | 報告: Gottlieb・Reinert の Listing 1（5 記号をビット面に分けて照合） | ここの例は 1 桁を横に並べてガードを置く独自の詰め方で、ビット面の方式とは格納順が違う |
| 4 Gray・Morton | 式: Bouyuklieva ほかの定理 2、Dick §2.3 の桁の交互配置 | 5 値の機器での採用。Morton の格子への読み替えはこの調査の一般化 |
| 5 記号列・トライ | 報告: Gottlieb・Reinert の表 2（5 記号の rank の実験） | select の実測 |
| 6 先読み加算 | 式: Weinberger の特許（任意の基数の桁上げ）と Brent・Kung | 5 値の信号で動く先読み加算器の実測。ここは区間を倍々にまとめる論理シミュレーションで、特定の回路の配線や遅延は再現していない |

## 出典と適用範囲

2026-12-14 確認。以下は原理の出典です。上の定数・桁幅・検査件数はこのデモの設定です。

- 整数は [Lemire・Bartlett・Kaser §4.1–4.2](https://arxiv.org/pdf/2012.12369v3#page=6)（著者稿 v3）の商と余りの条件を参照。シフト加算と丸めは位取りと余りから導出。5 進の 1 桁定数倍の先行例は [Lablans, US20060031278A1](https://patents.google.com/patent/US20060031278A1/en) の [0097]–[0098]。
- 集合は [Girish & John §2](https://www.uav.ro/jour/index.php/tamcs/article/download/2146/1930#page=3) の上限付き多重集合、ワードは [Vigna §4](https://vigna.di.unimi.it/ftp/papers/Broadword.pdf) の二進フィールド比較を参照。5 記号のビット面による照合と rank の実験は [Gottlieb・Reinert（2025）](https://link.springer.com/article/10.1186/s13015-025-00291-9) の Listing 1・表 2。
- [Bouyuklieva ほか §2・定理 2・Algorithm 7](https://www.mdpi.com/1999-4893/17/7/311) の反射 Gray と [Dick §2.3](https://arxiv.org/pdf/1007.0842v4#page=10) の桁交互配置を参照。格子の読み方は本調査の一般化。
- [Ferragina ほか §3.1–3.2](https://www.cs.helsinki.fi/u/vmakinen/papers/talg07.pdf) の多記号列への問い合わせを、ここでは位置列で実装。論文の圧縮木は実装していない。トライは [Sedgewick・Wayne §5.2 の TrieST](https://github.com/kevin-wayne/algs4/blob/master/src/main/java/edu/princeton/cs/algs4/TrieST.java#L47-L162) の 256 分岐と keysWithPrefix を参考に、キーを桁列に変え、接頭辞に一致する語数を保持する。
- [Weinberger, US3983382A](https://patents.google.com/patent/US3983382A/en)（題名は *Adder with fast detection of sum equal to zeroes or radix minus one*。基数 r の出力キャリーを展開した式が第 7〜9 欄にある）と [Brent & Kung §§3–4](https://maths-people.anu.edu.au/brent/pd/rpb060.pdf) を参照。ここでは区間長を倍にする論理シミュレーション（各段で全位置を更新する Kogge–Stone 型）を行い、特定回路の配線や遅延は再現しない。
