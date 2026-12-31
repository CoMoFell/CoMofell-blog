# CoMoFell ページデザインの制作順

ユーザー確認済みの順番で、OPEN SPACEの共通デザインを引き継ぎます。

| 順番 | ページ | 状態・参照 |
| --- | --- | --- |
| 0 | ロビー | [OPEN SPACE・ロゴ背景調整案](lobby-proposals-v3/open-space-logo-background-v2.png)を基調にする |
| 1 | プロフィール | [連絡先・SNS公式アイコン対応案](profile/profile-contact-icons-v3.png)とMD更新用テンプレートを作成 |
| 2 | イベントツリー | [次回開催強調案](event-tree/event-tree-upcoming-v2.png)を作成。最上部に開催予定、下に開催履歴のツリーと各HPへのリンク |
| 3 | blog | [記事一覧](blog/blog-index-v1.png)と[記事詳細](blog/blog-article-v1.png)の第1案を作成 |
| 4 | Calendar | [注目・参加の詳細4項目付き案](calendar/calendar-external-details-v4.png)を作成。イベント名・開催日時・開催地・HPを表示し、参加メンバー名は省略 |
| 5 | ランキング | [閲覧数に基づく人気記事案](ranking/ranking-articles-v1.png)を作成。週間・月間・累計を想定 |
| 6 | 検索 | [blog・イベント・ページの検索結果案](search/search-results-v1.png)を作成 |
| 7 | サイトマップ | [全8ページ＋ご利用にあたっての案内図](sitemap/sitemap-v2.png)を作成。フッターにもプライバシーポリシー・利用規約への導線を追加 |
| 追加 | プライバシーポリシー・利用規約 | [プライバシーポリシー](legal/privacy-policy-v1.png)・[利用規約](legal/terms-of-use-v1.png)のPNGと[本文草案・公開前の確認事項](legal/README.md)を作成。Cloudflare Web Analytics、メールとメンバー向けDiscord Bot、日本法を前提とする |

## 共通条件

- 全8ページをヘッダーで横並び表示し、表示中のページを選択状態にする。
- プライバシーポリシー・利用規約は共通フッターとサイトマップの「ご利用にあたって」から開く。ヘッダーは8項目のままとし、法律関係の2ページではメインナビの選択状態を付けない。
- 白・淡い緑・濃紺のOPEN SPACEを基本とし、緑 #94c361 と青 #02adeb をアクセントに使用する。
- 見出し・本文・英字は同じ書体（Noto Sans JPを想定）に統一する。元ロゴの文字はロゴの一部として扱う。
- 写真はblogの記事画像に限定する。メンバーのプロフィールアイコンにはユーザー指定によりGitHubのアイコンをそのまま使用する。
- メンバープロフィールは1人1ファイルのMDを正とし、名前・担当・自己紹介・GitHub・SNSリンクを随時更新する。Discord Botを利用する場合も同じMDへ反映し、GitHubのアイコンを使用する。
- 公式SNSは団体情報、個人SNSは各メンバーカードに配置する。X（Twitter）・YouTube・noteなどをMDの表示名とURLのリストで追加する。
- SNSは公式配布のアイコンを使用し、団体情報に連絡先 `official@comofell.jp` を掲載する。
- ロビーは紹介・次回イベント・最新情報・最新blogに抑える。
- Calendarにはイベント名とblogの記事名を表示する。主催・協賛は緑、注目・参加は青い枠、blog公開はグレーで区別し、開催形式の種別とは別管理する。
- [自動更新の設計案](lobby-proposals-v3/update-plan.md)に沿い、記事や各イベントHPのデータからロビー・Calendar・履歴を更新する。
- 各PNGの上端には比較用のテーマ・イメージを記載する。公開サイトではこの帯を表示しない。
