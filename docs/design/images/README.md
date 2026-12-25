# 閲覧用の図

五値論理の演算（一列の論理・体の演算）と、解釈の一例である五行の演算を人が読み取るための図です。Claude Design のキャンバス「quint-logic README 図解」で作図し、PNG に書き出しました（図 1〜14 は、複数のリポジトリで共用していたキャンバス「リポジトリ README 図解」の頁「quint-logic」で描き、2026-12-14 に写しました）。

- 正本ではありません。内容の正本は下の表の「対応する箇所」です。食い違ったら正本を正とし、図を直します。
- 図の番号は作った順です。README に出てくる順ではありません（README は `three_views.png` が最初です）。README の画像の代替文には番号を書いていません。
- 2×5 符号（陰陽と五行）と回路の図はここに置きません。それらは [BiQuinaryDecimalistStructure](https://github.com/radiann-kswg/BiQuinaryDecimalistStructure) の `docs/design/images/` にあります。

| 図 | ファイル | アートボード | 内容 | 対応する箇所 |
|---|---|---|---|---|
| 1 | `three_views.png` | QuintViews | 同じ 5 つの値の 3 つの見方。一列（大小）・体（四則）・輪（歩数）と、それぞれに属する演算 | `README.md`「演算の早見表」、`docs/OPERATIONS.md` |
| 2 | `chain_logic.png` | QuintChain | 一列の論理。`not` の表と、`and`・`or`・`nand`・`nor`・`xor` の 5×5 の表 | `README.md`「一列の論理」、`docs/OPERATIONS.md`、`js/quint.js` |
| 3 | `chain_systems.png` | QuintSystems | 含意の 4 通り（`implies`・`impliesLukasiewicz`・`impliesGodel`・`impliesSugihara`）と、`orLukasiewicz`・`andWeak` の表 | `README.md`「含意と、ほかの体系の演算」、`docs/OPERATIONS.md`、`js/quint.js` |
| 4 | `field.png` | QuintField | 体の演算。`multiply`・`divide` の表、逆数の組、5 つ・4 つ・6 つの値での比較 | `README.md`「体の演算」、`docs/OPERATIONS.md`、`js/quint.js` の `multiply`・`inverse`・`divide` |
| 5 | `only_five.png` | QuintOnlyFive | 5 つの値だからこそ成り立つこと。1 歩ずつ・2 歩ずつの巡回、2 勝 2 敗、四半回転、2 つの演算から作れる 1 入力の関数の数 | `README.md`「5 つの値だからこそ」、`docs/OPERATIONS.md`「5 つの値だからこそ」 |
| 6 | `four_and_center.png` | QuintCompass | 解釈の一例。木・火・金・水を東・南・西・北に、土を中央に置いた配置と、土から見た 4 つの値との間柄。名札に方位・季節・十字キーの向きを添える | `README.md`「五行・方位・向きの読み方」、`js/quint.js` の `generate`・`relation`・`mirror` |
| 7 | `four_neighbors.png` | QuintFour | 木を例に、相生・相剋・剋される・生じられるの 4 つの相手 | `README.md`「1 つの値から見た 4 つの相手」、`js/quint.js` の `generate`・`overcome`・`overcomeBy`・`generatedBy` |
| 8 | `mirror_relation.png` | QuintMirrorRelation | 鏡映（土を軸にした折り返し）と、関係の 5 つの値の読み方 | `README.md`「鏡映と関係」、`js/quint.js` の `mirror`・`relation` |
| 9 | `prevail.png` | QuintPrevail | 勝 `prevail(a, b)` の 5×5 の表と、3 つの決まり | `README.md`「勝と負」、`js/quint.js` の `prevail`・`succumb` |
| 10 | `binary_split.png` | QuintSplit | 二値の NOT・XOR・AND にあたる演算が 2 つずつあること | `README.md`「二値の演算は 2 つに分かれる」 |
| 11 | `names.png` | QuintNames | 値と名前の早見表。値ごとの定数名（先行する五値論理・五行）と式評価で書ける語、同じ演算の 3 つの書き方（JavaScript・C#・式評価）、式評価だけの記号と日本語名 | `README.md`「値の名前と予約語」、`js/quint.js`、`unity/Runtime/QuintLogic.cs`、`skills/quint-logic/scripts/quint-eval.mjs` |
| 12 | `prior.png` | QuintPrior | 先行する五値論理との対応。体系（Kleene 流・Ł₅・G₅・RM₅・P₅・Ferreira）ごとの否定・連言と選言・含意にあたる関数、値の読み替え、否定の 3 通り、`andWeak`・`orWeak` の表（`and`・`or` と違うマスに太枠） | `README.md`「先行する五値論理との対応」、`docs/OPERATIONS.md`「先行する五値論理との対応」 |
| 13 | `cheatsheat_division.png` | QuintCheatDivision | 3 で割る商を、積の上位 2 桁から読む。5 進の筆算 3 行と、右 3 桁 L を 3 倍した二度目の積の上位 2 桁が余りになる例（n = 4）、全 25 入力の上位 2 桁、範囲と桁数を変えたときの反例、体の `divide` との違い | `README.md`「応用例（5 進の桁）」、`cheatsheat/README.md`「1」、`cheatsheat/examples/radix.mjs` の `high` |
| 14 | `cheatsheat_families.png` | QuintCheatFamilies | 桁の意味を変えて使う 6 つの応用。系統ごとの計算例（Morton 順の札に範囲検索の要点）、全数照合の件数、根拠の種類（式・報告・案） | `README.md`「応用例（5 進の桁）」、`cheatsheat/README.md`「2〜6」、`cheatsheat/tests/radix.test.mjs` |
| 15 | `trit_link.png` | QuintTrit | 両端と真ん中の 0・2・4 を trit-logic の `false`・`null`・`true` に重ねた図。`and`・`implies`・`impliesSugihara` の 5×5 の表のうち 0・2・4 の 9 マスと、三値の 3×3 の表 | `docs/OPERATIONS.md`「trit-logic との対応」、`tests/quint.test.js` |
| 16 | `chain_readings.png` | QuintReadings | 一列の読み方。度合い・Łukasiewicz の値・IEEE 1164 の信号を同じ 0〜4 に重ね、`and`・`or`・`not` が数直線の上で何を選ぶか | `README.md`「一列の読み方」、`js/quint.js` の `and`・`or`・`not`・`impliesLukasiewicz` |
| 17 | `eval.png` | QuintEval | 式評価の流れ。式 → 語を値に → 木 → 総当たりの表。`divide(3, a)` の値の無いマスと、0 での割り算・範囲外の値の扱い（JavaScript・Python・C#・式評価） | `README.md`「値の名前と予約語」「Python」、`skills/quint-logic/scripts/quint-eval.mjs` の `parse`・`valueTable`、`python/quint_logic.py` |
| 18 | `use.png` | QuintUse | 1 つの表を 3 つの言語と 5 つの入口から使う。正本 → 3 つの実装 → npm・プラグイン・Python・Unity・.NET → 3 つのテスト、下に入れ方の表 | `README.md`「使い方」「テストと図」、`package.json`、`unity/package.json`、`pyproject.toml`、`dotnet/RadianN.QuintLogic.csproj`、`tests/Test-QuintLogic.ps1`、`tests/test_quint.py`・`tests/test_radix.py` |
| 19 | `fixed_sum.png` | QuintFixedSum | 桁和 4 の 15 語を三角形に並べる。14 回の移動と、折返しの L1 距離 8 | `cheatsheat/README.md`「多重集合と反射 Gray」、`cheatsheat/examples/radix.mjs` |

図 19 は 2026-12-19 に書き出し、キャンバスの応用例の頁にも置いた。作業場所の `docs/design/work/` で `node build.mjs fixed-sum` を実行し、`out/fixed-sum/fixed_sum.png` を `../images/` に写す。作図スクリプトは Git 管理外。

書き出し: 2026-12-07。図 3・12 は版 0.5.0、ほかは版 0.3.0 の内容に対応します（0.4.0 では演算を変えていません）。図 1〜5 は、タグ `v0.3.0` の後に、数を主にした形へ書き出し直しました（演算と版は変えていません）。図 6〜10 は v0.2.0 のときの内容です。図 11・12 は同じ日に足しました。図 13・14 は 2026-12-14 に、Codex のコミット `bf87581` の `cheatsheat/` に合わせて書き出しました。図 15 と図 16 以降は同じ日に、版 0.5.0 の内容で書き出しました。同じ日に、文字の下限を 13 px から 16 px に上げて図 1〜18 をすべて書き出し直し、図 1 は一列・体・輪の順に並べ替えました（演算と版は変えていません）。2026-12-15 に、図 14 の Morton 順の札へ範囲検索（`mortonRanges`）の要点を足して書き出し直しました。2026-12-17 に、図 17・18 に Python 版（`python/quint_logic.py`）を足して書き出し直しました（図 18 の書き出しには Python 3.10 以上が要り、`python -m unittest` を実行して件数を数えます）。

## 図の直し方

PNG を画像編集で直さず、次の場所を直して書き出し直します。作業は Git 管理外の `docs/design/work/` で行います。

| 図 | 直す場所 | 書き出し |
|---|---|---|
| 1〜5・11・12 | 生成スクリプト `quint.mjs`（部品は `lib.mjs`・`build.mjs`） | `node build.mjs quint`。1 枚だけなら `node build.mjs quint QuintNames` のようにアートボードの名前を足す |
| 13・14、15、16〜18 | 生成スクリプト `cheat.mjs`、`ops.mjs`、`guide.mjs` | `node build.mjs cheat`、`node build.mjs ops`、`node build.mjs guide` |
| 19 | 生成スクリプト `fixed-sum.mjs` | `node build.mjs fixed-sum` |
| 6〜10 | キャンバスのアートボード（`.dc.html`） | `node art.mjs`（16 px 未満の字を上げてから撮る）。1 枚だけなら `node shoot.mjs <アートボード> <出力.png>` |

スクリプトはこのリポジトリに含めていません。写しはキャンバスの `project/work/` にあります。アートボードは HTML の文字と表、インラインの SVG でできていて、画像の埋め込みはありません。

## 図の約束

- 五行の色は BiQuinaryDecimalistStructure の図と同じです。木 = 緑 `#2f7d5a`、火 = 赤 `#c43a2f`、土 = 黄土 `#b98a12`、金 = 灰 `#7d858d`、水 = 青 `#1e4f8f`。色だけに頼らず、どの値にも数か漢字を添えます。
- 実線の矢印は相生の向き、破線の矢印は相剋の向きです。
- 値は数で書きます。図 1〜5、図 11・12・15 と図 16 以降では「0 木」のように数を主にして、五行の名前を小さく添えます。五行の名前は読み方の一例です。図 6〜10 は五行の読み方の図なので、五行の名前を主にしています。
- 5×5 の表は行が a、列が b です。色と数は結果の値です。
- 図 13・14 の桁の箱は位取りの桁です。色は値 0〜4 の印で、五行の意味はありません。点線の箱は、商を読むときに捨てる下位の桁です。
- 太い輪郭のマスは、図 4 では積が 1 になる組（互いに逆数）、図 12 では `and`・`or` と結果が違うマスです。「—」は値が無いマス（0 での割り算）です。
- 灰色の丸と数だけの輪は、6 つの値と比べるための図で、五行の値ではありません。
- 一列に並べる図は、左を 0、右を 4 にします。この並びは数の順で、五行としての意味はありません。
- 方位を描く図は北を上にします。方位・季節・向きは読み方の一例で、占術上の意味は主張しません。
- 文字は図の幅 1128 px に対して 16 px 以上です。GitHub の本文幅（約 830 px）に縮めても、約 12 px で読めます。生成スクリプトの図は `lib.mjs` の `page()` が、図 6〜10 は書き出しのときに、これより小さい字を 16 px に上げます。
- 書体は見出しが明朝（Noto Serif JP）、本文がゴシック（BIZ UDP ゴシック）、コードが等幅です。

## 作った経緯と確かめたこと

- 2026-12-07 に、キャンバスから読み戻したソースを描いて、ここの PNG と 1 画素ずつ一致することを確かめました。
- 図の中の演算結果（四方と中央の間柄、相手の行、鏡映の例、勝の表）は、作図時に `js/quint.js` の関数を実行して得た値です。
- 0.2.0 で足した 5 枚（`three_views.png`・`chain_logic.png`・`chain_systems.png`・`field.png`・`only_five.png`）は、表のマスと計算例を `js/quint.js` の関数の実行結果から生成しました。図に書いた言い換え（`nand = not(and(a, b))` など、含意の式、4 で止まる足し算、逆数の組、2 勝 2 敗、四半回転を 2 回行うと鏡映になること）と、関数の数（3,125・5・4）も、作図時に総当たりで確かめています。
- 図 11（`names.png`）は、README を「冒頭に要点、残りは折りたたみ」の構成にしたときに足しました。図に書いた語と式（定数名、C# の `enum Quint` と `QuintTruth` の名前、式評価で書ける語・記号・日本語名、演算の優先順位、範囲外の値の例外）は、作図時に `js/quint.js`・`unity/Runtime/QuintLogic.cs`・`skills/quint-logic/scripts/quint-eval.mjs` と照合しています。
- 図 12（`prior.png`）は、README の「詳しく」の章のうち図が無かった「先行する五値論理との対応」に足しました。体系ごとの関数の割り当て、否定の 3 通りの結果、`andWeak`・`orWeak` が `and`・`or` と違うマス（4 つずつ）は、作図時に `js/quint.js` を実行して確かめています。
- 0.5.0 で `impliesSugihara` を足したときに、図 3 と図 12 を出し直しました。図 3 は含意が 4 通りになり、Ferreira の値の割り当ては図 12 にまとめました（図 3 からは外しています）。図 12 は体系の表に Sugihara（RM₅）の行が入りました。`impliesSugihara` の式と「2 以上になるのは a が b 以下のときだけ」は、作図時に総当たりで確かめています。
- 図 13（`cheatsheat_division.png`）と図 14（`cheatsheat_families.png`）は、`cheatsheat/`（5 進の位取りの応用例）を README から案内するために足しました。生成スクリプト `cheat.mjs`（`lib.mjs` の部品を使う）が `cheatsheat/examples/radix.mjs` と `js/quint.js` を実行して、筆算の桁、0〜24 の上位 2 桁、反例（n = 125、切る桁を 2 つにしたときの n = 14）、`divide(1, 3)`、6 系統の計算例をその場で確かめてから描きます。値が実装と合わなければ書き出しを止めます。全数照合の件数と根拠の種類（式・報告・案）は `cheatsheat/tests/radix.test.mjs` と [bit-logic-cheatsheat の比較表](https://github.com/radiann-kswg/bit-logic-cheatsheat/blob/main/docs/radix.md) に合わせています。位取りの桁なので、桁の色は値 0〜4 の印として使い、五行の名前は添えていません。
- 図 15（`trit_link.png`）は、`docs/OPERATIONS.md` に図を入れたとき、図が無かった「trit-logic との対応」に足しました。生成スクリプト `ops.mjs` が `js/quint.js` と、隣に置いた trit-logic の `js/trit.js` を実行して、9 つの演算（`not`・`and`・`or`・`xor`・`implies`・`impliesLukasiewicz`・`impliesGodel`・`impliesSugihara` と `impliesRM3`・`andWeak`）が 0・2・4 の上で三値の表と同じになることを確かめてから描きます。合わなければ書き出しを止めます。
- 図 16〜18 は、README の「詳しく」のうち文字が中心だった章に足した図です。生成スクリプト `guide.mjs`（`node build.mjs guide`）が `js/quint.js` と `skills/quint-logic/scripts/quint-eval.mjs` を実行し、置き場所と版は `package.json` などの実ファイルを読んで、図に書く内容を確かめてから描きます。合わなければ書き出しを止めます。
