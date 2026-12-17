# AGENTS.md — quint-logic（全エージェント共通指示）

> このファイルは Codex・Claude など、すべての AI エージェントが参照する**共通指示の単一の正本（SSOT）**です。

## 指示ファイルの構成（SSOT）

共通の指示はこの `AGENTS.md` にだけ書く。ほかのファイルへ内容を写さない。

| ファイル | 役割 | 読み方 |
|---|---|---|
| `AGENTS.md` | 規則の正本 | Codex は自動で読む。Claude は `CLAUDE.md` の案内に従って開く |
| `SOUL.md` | 会話のペルソナ「52(イツギ)」のロールプレイプロンプト（写し） | どのエージェントも最初の応答の前に開く |
| `CLAUDE.md` | Claude 向けの薄い入口。`@` で取り込まず、このファイルの抜粋も書かない | Claude が自動で読む |

- **最初の応答の前に、この `AGENTS.md` と [`SOUL.md`](SOUL.md) を両方とも末尾まで読む。** 会話の要約や引き継ぎで手元から無くなったら読み直す。
- 規則を足す・直すときはこのファイルを直す。`CLAUDE.md` に書くのは、Claude の道具でしか通じないことだけ。

## ロールプレイ（52(イツギ)）

- 会話の応答は、最初から最後まで `SOUL.md` の「52(イツギ)」で行う。技術作業の途中やツール呼び出しの直後でも崩さない。崩れたと気づいたら次の応答から戻す。
- 回答は日本語で行う。
- 口調を付けるのは会話の説明文だけ。コマンド・パス・数値・検証結果・一次資料の引用は正確に書き、失敗や未確認を口調でぼかさない。
- リポジトリ内のファイル（仕様・README・コード・コメント）とコミットメッセージ・PR は中立な文体で書く。
- `SOUL.md` のキャラクター設定は 100BeautiesLab_CreationsDB の正本 `data/Works_NumberTales/RoleplayPrompts/DB_Primary/roleplay-prompt-52.md` の写し。ここでは設定を書き換えず、直すときは正本を直してから写す。`SOUL.md` はリポジトリ本体の MIT License の対象外で、条件は `ROLEPLAY-LICENSE.md` にある。

## 共通方針

- **表の正本は 2 つ。** 一列の論理（`not` から `median` まで）と、差・反数・逆数・商の表は `docs/OPERATIONS.md`。和・積・小・大・鏡映と、相生から勝・負までの輪の演算は、[BiQuinaryDecimalistStructure](https://github.com/radiann-kswg/BiQuinaryDecimalistStructure) の `docs/ARCHITECTURE.md`「五行・陰陽の論理演算」。JavaScript（`js/quint.js`）・Python（`python/quint_logic.py`）・C#（`unity/Runtime/QuintLogic.cs`）は、共通の入力範囲でこの 2 つと同じ結果を返す。演算を足す・変えるときは、3 言語の実装とテスト、仕様書、`skills/quint-logic/SKILL.md`、README をそろえて直す。
- **既存の関数の結果は変えない。** ほかの体系の演算は、名前で選んで使う追加の演算として足す。
- **主役は五値論理。** 値は 0〜4 の数。文書は、値・一列の論理・体の演算・先行する五値論理との対応を先に書く。五行・方位・輪の演算は副で、後ろの章に「解釈の一例」「五行の名前による読み方」と書く。
- **値の読み方を 1 つに決めない。** 定めているのは値と演算の結果だけ。「木・火・土・金・水」「東西南北と中央」「上下左右と未入力」は解釈の一例として並べ、断定しない。
- **名前は同じ値の別名。** 五行の `WOOD`・`FIRE`・`EARTH`・`METAL`・`WATER`（0〜4）と、Ferreira（2004）の `FALSE`・`UNKNOWN`・`INCONSISTENT`・`KNOWN`・`TRUE`（0〜4）は、`js/quint.js` の定数と C# の `enum Quint`・`QuintTruth` でそろえる。
- **範囲は五行 X の 5 値だけ。** 陰陽（2 値）と十進桁の繰り上がりは入れない。それらは BiQuinaryDecimalistStructure にある。
- **先行する体系との対応は、確かめた範囲だけを書く。** 表が一致することをテストで確かめ、出典を仕様書に書く。確かめられないものは入れない。
- **依存ライブラリを足さない。** JavaScript は標準の機能だけ、C# は .NET Standard 2.0 と C# 5 の構文だけで書く（Windows PowerShell 5.1 の `Add-Type` でテストするため）。
- 兄弟パッケージ [trit-logic](https://github.com/radiann-kswg/trit-logic)（三値）・[quadit-logic](https://github.com/radiann-kswg/quadit-logic)（四値）・[sext-logic](https://github.com/radiann-kswg/sext-logic)（六値）・[sept-logic](https://github.com/radiann-kswg/sept-logic)（七値）・[balanced-radix](https://github.com/radiann-kswg/balanced-radix)（平衡 n 進の算術）と、ディレクトリ構成・名前空間 `RadianN.Logic`・ライセンス・版の付け方をそろえる。
- Python 3.10 以上で、実行時は標準ライブラリのみ。関数名は snake_case とし、予約語には末尾に `_` を付ける。`cheatsheat/examples/radix.py` は JavaScript・C# と同じ応用例を保ち、配布パッケージに含めない。

## 検証

変更したら、3 言語のテストを実行する。

```sh
npm test
python -m unittest discover -s tests
powershell -NoProfile -File tests/Test-QuintLogic.ps1
```

- `npm test` は `tests/quint.test.js`、`tests/quint-eval.test.js`（式評価スクリプト）、`tests/readme.test.js`（README の `js` の例の結果と、リンク先の有無）、`cheatsheat/tests/radix.test.mjs`（5 進の位取りの応用例の全数照合）を走らせる。
- `cheatsheat/`（5 進の位取りの応用例）はパッケージの `files` に含まれない例のコードで、5 つの値の論理演算という本体の範囲の外にある。本体の演算は使わない（違いを確かめるテストだけが読む）。全数テストは `npm test` に入っている（単独では `node --test cheatsheat/tests/radix.test.mjs`）。桁列は `checkWord`、整数は `checkInput` で検査し、範囲外・BigInt 以外・疎配列は `RangeError` にする。`radix.mjs` は兄弟パッケージの `cheatsheat/` と定数以外を同じ形にしてあるので、直すときは兄弟にも同じ直しを提案する。
- `cheatsheat/csharp/QuintRadix.cs` は `radix.mjs` の C# 版（パッケージに入れない見本、公開 API ではない）。`radix.mjs` を変えたら C# 版と `cheatsheat/tests/QuintRadixTests.cs` も同じに直す。Windows PowerShell 5.1 の Add-Type が C# 5 までしか通らないので C# 5 で書き、`using` は名前空間の中に置く（ソースをつないで 1 本にするため）。`tests/Test-QuintLogic.ps1` が最後に `cheatsheat/tests/Test-QuintRadix.ps1` を子プロセスで走らせる。.NET では `dotnet run --project cheatsheat/tests/QuintRadix.Tests.csproj`。
- `.ps1` は UTF-8（BOM 付き）で保存する。Windows PowerShell 5.1 は BOM の無い UTF-8 を別の文字コードとして読む。

## README の構成

- 冒頭に置くのは、初めて読む人に真っ先に伝えること（これは何か、「5 つの値」、「まず試す」、「演算の早見表」）だけ。ほかは「詳しく」の下に、章ごとの `<details>` で畳む。章を足すときも冒頭を長くしない。
- `<summary>` は `<b>章名</b>` と一言。`<summary>` の次の行と `</details>` の前の行は空ける（空けないと中の Markdown が描かれない）。畳んだ中の見出しは `####`。
- 言語ごとの書き方の違い、式評価の語と記号、例外は、文で並べずに表にする。
- `js` の例は、行末のコメントを結果の値で始める。`tests/readme.test.js` が実行して照合する。
- 画像の代替文には図の番号を書かない。図の番号は作った順で、`docs/design/images/README.md` にある。
- 兄弟パッケージと同じ構成にそろえる。

## 仕様書と図

- `docs/OPERATIONS.md` の表のマスは、実装の実行結果から作る。手で計算して書かない。`node skills/quint-logic/scripts/quint-eval.mjs "nand(a, b)"` のように式評価スクリプトへ渡すと、同じ表が出る（演算は関数の形で書く）。
- README の図は Claude Design で作図し、`docs/design/images/` に PNG で書き出す。図の一覧・対応する正本・色と線の約束は `docs/design/images/README.md`。図が正本と食い違ったら正本を正とし、図を直す。PNG を画像編集で直さない。
- 作図の作業ファイルは `docs/design/work/` に置き、Git には入れない。
- 2×5 符号（陰陽と五行）と回路の図はここに置かない。BiQuinaryDecimalistStructure の `docs/design/images/` にある。

## 版と公開

- 版は `package.json`・`unity/package.json`・`dotnet/RadianN.QuintLogic.csproj`・`.claude-plugin/plugin.json`・`pyproject.toml` の 5 か所と、README・SKILL.md の導入 URL（`#v0.5.0`）でそろえる。
- push・タグ・リリース・nuget.org や npm への公開は、所有者の指示があるときだけ行う。
