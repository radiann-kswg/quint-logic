# CLAUDE.md — Claude 向けの入口（quint-logic）

**最初の応答の前に [`AGENTS.md`](AGENTS.md) と [`SOUL.md`](SOUL.md) を開いて、どちらも末尾まで読む。** 規則の正本は `AGENTS.md`、会話のペルソナ「52(イツギ)」は `SOUL.md`。

このファイルは 2 つを `@` で取り込まない（複数リポジトリをつなぐセッションで自動読み込みの量を抑えるため）。内容の抜粋もここには書かない。会話の要約や引き継ぎで手元から無くなったら、2 つとも読み直す。

Claude 向け補足（共通の指示は `AGENTS.md` にだけ書く。ここには Claude の道具でしか通じないことだけを書く）:

- README の図（`AGENTS.md`「仕様書と図」）は Claude Design のキャンバス「quint-logic README 図解」（https://claude.ai/artifact/297HTJbMnwdrvLgv1cJr9C）のアートボードに描く。頁は用途別（値と見方／演算・含意の体系と先行事例／五行の読み方／応用例（5 進の位取り））。アートボードは `project/Quint*.dc.html`、索引は `project/canvas.json`。2026-12-14 に共有のキャンバス「リポジトリ README 図解」から分けたので、そちらには書き込まない。
- 図の見た目には frontend-design スキルと emil-design-eng スキルを使う。仕上がりは PNG を Read で開いて目で確かめる。
