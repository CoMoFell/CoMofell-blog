# サイトの管理

GitHubとCloudflareの設定、困ったときの対応をまとめています。設定の変更には、リポジトリやCloudflareの管理者権限が必要です。

- [公開のしくみ](#公開のしくみ)
- [設定の一覧](#設定の一覧)
- [困ったとき](#困ったとき)
- [公開した内容を元に戻す](#公開した内容を元に戻す)
- [独自ドメインを設定し直す](#独自ドメインを設定し直す)

> [!CAUTION]
> **`comofell.jp`(wwwなし)の `A` レコードと `MX` レコードは変更しないでください。** 変更すると、`@comofell.jp` のメールが届かなくなります。
> GitHubに「`comofell.jp` is improperly configured」と表示されても、直す必要はありません。

このリポジトリは公開されています。パスワード、トークン、サーバーのIPアドレスは、ここに書かないでください。

## 公開のしくみ

| きっかけ | 動くもの |
| --- | --- |
| PRを作成・更新 | `CI`: 書き間違いがないか確認する。公開はしない |
| `main` にマージ | `Deploy`: サイトを作り直して公開する |
| 1時間ごと(毎時17分ごろ) | `Deploy`: 公開日時を過ぎた記事・イベントを公開する |
| 手動 | `Deploy`: 下の手順で、いつでも実行できる |

**手動で公開し直す手順**: [Actions → Deploy](https://github.com/CoMoFell/CoMofell-blog/actions/workflows/deploy.yml) → **Run workflow** → ブランチが `main` であることを確認 → **Run workflow**

## 設定の一覧

### GitHub Pages

[Settings → Pages](https://github.com/CoMoFell/CoMofell-blog/settings/pages)

| 項目 | 設定 |
| --- | --- |
| Source | GitHub Actions |
| Custom domain | `www.comofell.jp` |
| Enforce HTTPS | オン |

HTTPSの証明書は、GitHubが自動で更新します。

### リポジトリ変数

[Settings → Secrets and variables → Actions → **Variables**](https://github.com/CoMoFell/CoMofell-blog/settings/variables/actions) の「Repository variables」で設定します。「Secrets」に入れると読み込まれません。

| 変数 | 内容 |
| --- | --- |
| `SITE_URL` | 公開URL。`https://www.comofell.jp` |
| `PUBLIC_CF_BEACON_TOKEN` | Cloudflare Web Analyticsのトークン。未設定ならアクセス解析をしない |

**変数を変えたあとは、Deployを手動で実行してください。** 実行するまで反映されません。

`PUBLIC_CF_BEACON_TOKEN` は、CloudflareのWeb Analyticsでサイトを追加すると表示されるコードの、`"token": "..."` の `...` の部分です。公開ページのHTMLに載る値なので、秘密にする必要はありません。

### Cloudflare

DNSの `www` は、GitHub Pages(`組織名.github.io`)へ向けた `CNAME` レコードです。Proxy statusは **DNS only** にしています。

- **Proxied** に切り替える場合は、証明書が発行されたあとに、SSL/TLSを **Full** にしてから行います。
- **Proxied** にした場合は、Cloudflareのアクセス解析の自動挿入と `PUBLIC_CF_BEACON_TOKEN` の、どちらか一方だけを使います。両方使うと二重に数えられます。

## 困ったとき

| 症状 | 原因と対応 |
| --- | --- |
| マージしたのに反映されない | [Actions](https://github.com/CoMoFell/CoMofell-blog/actions)で `Deploy` の結果を見る。成功していれば、数分待って再読み込みする |
| 予約した記事・イベントが出ない | 日時と `+09:00` を確認する。定期更新は遅れることがあるので、急ぐときはDeployを手動で実行する |
| 予約がいつまでも公開されない | 60日間リポジトリに動きがないと、GitHubが定期更新を止める。Actions → Deploy → **Enable workflow** で再開する |
| サイト全体が404になる | Pagesの Source と Custom domain を確認する |
| デザインが崩れ、リンクが404になる | `SITE_URL` が実際のURLと違う。変数を直して、Deployを手動で実行する |
| `deploy` だけが失敗する | Pagesの Source が GitHub Actions になっているか確認し、Deployを手動で実行する |
| `comofell.jp` is improperly configured と出る | `www` なしのドメインについての表示。`www` には影響しないので、**何も変えない** |
| 「接続がプライベートではありません」と出る | 証明書がまだ発行されていない。Custom domainを登録した直後は、最大24時間ほど待つ |
| DNS check is in progress が続く | 30分ほど待って再読み込みする。変わらなければ、Custom domainを一度 **Remove** して登録し直す |

## 公開した内容を元に戻す

1. [マージ済みのPR](https://github.com/CoMoFell/CoMofell-blog/pulls?q=is%3Apr+is%3Amerged)から、戻したいPRを開く
2. **Revert** を押し、できたPRをマージする

数分後に、サイトが元の内容に戻ります。

急いでサイト全体を止めるときは、[Settings → Pages](https://github.com/CoMoFell/CoMofell-blog/settings/pages) のメニュー(…)から **Unpublish site** を選びます。再開するには、Deployを手動で実行します。

> [!IMPORTANT]
> 元に戻しても、**変更履歴には残ります**。パスワードやトークンを載せてしまったときは、まずそれを無効にしてください。個人情報を載せてしまったときは、履歴からの削除が必要なので、開発担当に連絡してください。

## 独自ドメインを設定し直す

ドメインを変えるときや、設定が消えたときの手順です。

1. PagesのCustom domainに、使うドメインを登録する
2. DNSに、`www` からGitHub Pages(`組織名.github.io`)への `CNAME` レコードを **DNS only** で追加する。`/CoMofell-blog` は付けない
3. 変数 `SITE_URL` を `https://` から始まる新しいURLにする
4. Deployを手動で実行する
5. 証明書が発行されたら、**Enforce HTTPS** をオンにする
