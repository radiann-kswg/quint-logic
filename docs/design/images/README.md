# 閲覧用の図

五行の演算を人が読み取るための図です。Claude Design のキャンバス「リポジトリ README 図解」の頁「quint-logic」で作図し、PNG に書き出しました。

- 正本ではありません。内容の正本は下の表の「対応する箇所」です。食い違ったら正本を正とし、図を直します。
- 図を直すときは、キャンバスのアートボードを直してから書き出し直します。この PNG を画像編集で直しません。
- 図の中の演算結果（四方と中央の間柄、相手の行、鏡映の例、勝の表）は、作図時に `js/quint.js` の関数を実行して得た値です。
- 2×5 符号（陰陽と五行）と回路の図はここに置きません。それらは [BiQuinaryDecimalistStructure](https://github.com/radiann-kswg/BiQuinaryDecimalistStructure) の `docs/design/images/` にあります。

| ファイル | アートボード | 内容 | 対応する箇所 |
|---|---|---|---|
| `four_and_center.png` | QuintCompass | 解釈の一例。木・火・金・水を東・南・西・北に、土を中央に置いた配置と、土から見た 4 つの値との間柄。名札に方位・季節・十字キーの向きを添える | `README.md`「5 つの値の読み方（解釈の一例）」、`js/quint.js` の `generate`・`relation`・`mirror` |
| `four_neighbors.png` | QuintFour | 木を例に、相生・相剋・剋される・生じられるの 4 つの相手 | `README.md`「1 つの行から見た 4 つの相手」、`js/quint.js` の `generate`・`overcome`・`overcomeBy`・`generatedBy` |
| `mirror_relation.png` | QuintMirrorRelation | 鏡映（土を軸にした折り返し）と、関係の 5 つの値の読み方 | `README.md`「鏡映と関係」、`js/quint.js` の `mirror`・`relation` |
| `prevail.png` | QuintPrevail | 勝 `prevail(a, b)` の 5×5 の表と、3 つの決まり | `README.md`「勝と負」、`js/quint.js` の `prevail`・`succumb` |
| `binary_split.png` | QuintSplit | 二値の NOT・XOR・AND にあたる演算が 2 つずつあること | `README.md`「二値の演算は 2 つに分かれる」 |

書き出し: 2026-12-07。v0.1.0 に対応。

## 図の約束

- 五行の色は BiQuinaryDecimalistStructure の図と同じです。木 = 緑 `#2f7d5a`、火 = 赤 `#c43a2f`、土 = 黄土 `#b98a12`、金 = 灰 `#7d858d`、水 = 青 `#1e4f8f`。色だけに頼らず、どの行にも漢字を添えます。
- 実線の矢印は相生の向き、破線の矢印は相剋の向きです。
- 方位を描く図は北を上にします。方位・季節・向きは読み方の一例で、占術上の意味は主張しません。
- 文字は図の幅 1128 px に対して 13 px 以上です。
- 書体は見出しが明朝（Noto Serif JP）、本文がゴシック（BIZ UDP ゴシック）、コードが等幅です。
