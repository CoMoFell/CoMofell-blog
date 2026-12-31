# CoMofell-blog

MarkdownをPRで追加し、`main` にマージすると公開されるブログです。
Astro(ページ生成)、Vue.js(画面)、Rust/WASM(背景描画)で作り、GitHub Pagesで公開します。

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
---

本文
```

- 日時には引用符と時差(`+09:00`)が必要です。
- `pubDate` が未来の記事は、その時刻を過ぎた後の定期ビルド(1時間ごと)で公開されます。GitHubの混雑で遅れることがあります。
- このリポジトリは公開されているため、公開日時前の記事もGitHub上では読めます。

## ローカルで確認する

必要なもの: Node.js 24、[rustup](https://rustup.rs/)

```sh
npm ci
cargo install wasm-bindgen-cli --version 0.2.132 --locked
npm run build:wasm   # 初回と、crates/ を変更したとき
npm run dev          # 未来の日時の記事も表示される
```

検索は `npm run build` の後に `npm run preview` で確認できます。

| コマンド | 内容 |
| --- | --- |
| `npm run check` | 型チェック |
| `npm run build` | 本番ビルドと検索データの作成 |
| `cargo test` | 描画の計算部分のテスト |

## 構成

- `src/content/posts/`: 記事
- `src/config.ts`: サイト名と説明
- `src/styles/global.css`: 色や余白などの変数と共通スタイル
- `src/components/HeroCanvas.vue`、`crates/graphics/`: トップページの背景描画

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
