# CoMofell-blog

MarkdownをPRで追加し、`main` にマージすると公開されるブログです。
Astro(ページ生成)、Vue.js(画面)で作り、GitHub Pagesで公開します。

## 内容を更新する

次のファイルを変更して `main` にマージすると、関係するページがすべて自動で更新されます。
各フォルダの `_template.md` をコピーして使ってください(`_` で始まるファイルは公開されません)。

| 更新したい内容 | 編集する場所 | 反映先 |
| --- | --- | --- |
| 記事・お知らせ | `src/content/posts/*.md` | ロビー、blog、タグ、Calendar、検索、RSS |
| イベント | `src/content/events/*.md` | ロビーの次回イベントと最新情報、イベントツリー、Calendar、検索 |
| メンバー | `src/content/members/*.md` | プロフィール、記事の執筆者、検索 |
| リンク・公式SNS・連絡先 | `src/data/site.yaml` | ヘッダー、フッター、サイトマップ、プロフィール |
| 規約・ポリシー | `src/content/legal/*.md` | 各ページ、フッター、サイトマップ、検索 |

- **最新情報**: 「お知らせ」タグの記事と、公開したイベントから新しい2件を表示します。それ以外の記事は「最新のblog」に出ます。対象のタグは `site.yaml` の `newsTags` で変えられます。
- **次回イベント**: 主催・協賛(`organizer` / `sponsor`)で `status: "scheduled"` のうち、最も近いものを表示します。
- **開催済みイベント**: 終了後に `status: "completed"` へ変更すると、イベントツリーに載ります。自動では載りません。
- **規約・ポリシー**: 現在は草案(`draft: true`)のため、公開サイトには出ません。互いにリンクしているので、2つ同時に公開してください。[公開前の確認事項](design/legal/README.md)も参照してください。
- URLや日時の書き間違い、必須項目の漏れがあるとCIが失敗し、公開されません。

## 記事を書く

1. ブランチを作り、`src/content/posts/<URLに使う名前>.md` を追加する
2. PRを作り、CIの成功を確認する
3. `main` にマージする(数分で公開されます)

```md
---
title: "記事のタイトル"
description: "一覧や検索結果に表示する概要"
pubDate: "2027-01-10T09:00:00+09:00"
updatedDate: "2027-01-12T09:00:00+09:00" # 任意
tags: ["Rust", "お知らせ"] # 任意
author: "member-id" # 任意。members/ のファイル名
coverImage: "./photo.webp" # 任意。記事と同じフォルダの画像
coverAlt: "画像の説明" # coverImage を使う場合は必須
---

本文
```

- 日時には引用符と時差(`+09:00`)が必要です。
- `pubDate` が未来の記事は、その時刻を過ぎた後の定期ビルド(1時間ごと)で公開されます。GitHubの混雑で遅れることがあります。
- このリポジトリは公開されているため、公開日時前の記事もGitHub上では読めます。

## ローカルで確認する

必要なもの: Node.js 24

```sh
npm ci
npm run dev          # 公開前の記事と下書きも表示される
```

検索は `npm run build` の後に `npm run preview` で確認できます。

| コマンド | 内容 |
| --- | --- |
| `npm run check` | 型チェック |
| `npm run build` | 本番ビルドと検索データの作成 |

## 構成

- `src/content/`: 記事・イベント・メンバー・規約(項目の定義は `src/content.config.ts`)
- `src/data/site.yaml`: サイト名・連絡先・リンク
- `design/`: [最終デザイン一覧](design/final-design-list.md)と制作記録
- `src/styles/global.css`: OPEN SPACEの色・余白・書体と共通スタイル
- `public/brand/`: ロゴ・公式SNSアイコン

## 公開の設定

### GitHub Pages

Settings → Pages → Source を **GitHub Actions** にします。

Settings → Secrets and variables → Actions → **Variables** で次を設定します。

| 変数 | 内容 |
| --- | --- |
| `SITE_URL` | 公開URL(例: `https://blog.example.com`)。未設定なら `https://comofell.github.io/CoMofell-blog` |
| `PUBLIC_CF_BEACON_TOKEN` | Cloudflare Web Analyticsのトークン。未設定なら計測しない |

### 独自ドメイン(Cloudflare)

1. CloudflareのDNSに `CNAME` レコード(サブドメイン → `comofell.github.io`)を **DNS only** で追加する
2. Settings → Pages → Custom domain にドメインを登録する
3. 証明書の発行後、**Enforce HTTPS** を有効にする
4. 変数 `SITE_URL` を設定し、Actionsの Deploy を手動で実行する
5. Cloudflareのプロキシを使う場合は、SSL/TLSを **Full** にしてから **Proxied** に切り替える

プロキシを使う場合、Web Analyticsの自動挿入と `PUBLIC_CF_BEACON_TOKEN` は、二重計測を避けるためどちらか一方だけを使います。

### 定期ビルドが止まったとき

60日間リポジトリに活動がないと、GitHubが定期実行を停止します。Actions → Deploy から再度有効にしてください。
