# 開発のしかた

デザインや機能を変更する人向けの説明です。記事の追加だけなら、[更新のしかた](updating.md)を見てください。

## 使っている技術

| 技術 | 役割 |
| --- | --- |
| [Astro](https://docs.astro.build/) | ページの生成 |
| [Vue.js](https://ja.vuejs.org/) | カレンダー、検索など、画面上で動く部品 |
| [Pagefind](https://pagefind.app/) | サイト内検索 |
| GitHub Actions / GitHub Pages | チェックと公開 |

## ローカルで動かす

必要なもの: Node.js 24

```sh
npm ci
npm run dev
```

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発用サーバー。**下書きと公開日時前の内容も表示される** |
| `npm run check` | 型チェック |
| `npm run build` | 本番ビルドと検索データの作成 |
| `npm run preview` | ビルドした内容の確認。検索はここで確認する |

## 変更の手順

作業の前に、必ず `main` を最新にしてからブランチを作ります。

```sh
git switch main
git pull
git switch -c feat/作業の名前
```

変更したら `npm run check` と `npm run build` を実行し、PRを作ります。`main` に直接pushしないでください。すぐに公開されます。

## 構成

| 場所 | 内容 |
| --- | --- |
| `src/content/` | 記事・イベント・メンバー・規約 |
| `src/content.config.ts` | 上の項目の定義と、書き間違いのチェック |
| `src/data/site.yaml` | サイト名・連絡先・リンク。`src/config.ts` で読み込み、チェックする |
| `src/lib/` | 公開日時の判定、並べ替え、日付、URL |
| `src/pages/` | 各ページ |
| `src/components/` | 部品。`.astro` は表示だけ、`.vue` は画面上で動くもの |
| `src/styles/global.css` | 色・余白・書体・動きの共通スタイル |
| `public/brand/` | ロゴ、公式SNSのアイコン |
| `design/` | [最終デザイン一覧](../design/final-design-list.md)と制作記録 |

気を付けること:

- サイト内のURLは `src/lib/url.ts` の `withBase` を通します。直接書くと、公開先のURLによってリンクが切れます。
- 公開してよいかの判定は `src/lib/publish.ts` にまとめています。ページごとに書かないでください。
- `src/config.ts` を `.vue` から読み込まないでください。YAMLの処理までブラウザに配信されます。
- 項目を増やしたり変えたりしたときは、`_template.md` と[更新のしかた](updating.md)も直してください。

## 動きを調整する

動きはCSSだけで作っています。速さや距離は、`src/styles/global.css` の先頭にある変数で変えられます。

| 変数 | 内容 |
| --- | --- |
| `--motion-fast` | カードの反応と、ページの切り替えの長さ |
| `--motion-enter` | ページを開いたときの登場の長さ |
| `--motion-step` | 登場する要素どうしの間隔 |
| `--motion-rise` | 現れるときに動く距離 |
| `--motion-ease` | 緩急 |

| 動き | 場所 |
| --- | --- |
| 登場、スクロール表示、カードの反応、ページの切り替え | `src/styles/global.css` |
| イベントツリーの成長 | `src/components/EventTree.vue` |
| 次回イベントまでの日数の数え上げ | `src/components/EventCountdown.vue` |

- 端末で「視差効果を減らす」を設定している人には動かしません。新しい動きは `@media screen and (prefers-reduced-motion: no-preference)` の中に書いてください。
- スクロールに合わせた動きに未対応のブラウザでは、最初から完成した状態で表示します。
- `animation-timeline` は、省略形の `animation` と一緒に使わないでください。ビルド時の圧縮で1つにまとめられ、動かなくなります。`npm run dev` では気付けないので、`npm run build` のあとに `npm run preview` で確認してください。
