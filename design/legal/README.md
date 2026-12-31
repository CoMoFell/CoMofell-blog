# CoMoFell プライバシーポリシー・利用規約

OPEN SPACEの共通デザインに合わせた2ページの本文草案とPNGデザインです。公開ページへの組み込みは行っていません。

## 成果物

| ページ | 本文の正本 | デザイン |
| --- | --- | --- |
| プライバシーポリシー | [privacy-policy.md](privacy-policy.md) | [privacy-policy-v1.png](privacy-policy-v1.png) |
| 利用規約 | [terms-of-use.md](terms-of-use.md) | [terms-of-use-v1.png](terms-of-use-v1.png) |

PNGは本文を抜粋したレイアウト見本です。全文はMDを使用し、PNG内の要約から本文を転記しないでください。比較用のテーマ・イメージの帯と「草案」の表示は、公開に必要な確認が済んだ際に外します。

- プライバシーポリシーのテーマ：安心してつながるために。イメージ：透明性・信頼・読みやすさ。
- 利用規約のテーマ：ともに使うための約束。イメージ：明快・公正・落ち着き。
- 全8ページのヘッダーは維持し、法律関係の2ページではメインナビの選択状態を付けません。
- 全ページ共通フッターとサイトマップ下部に2ページへのリンクを追加する設計です。想定URLは `/privacy/`、`/terms/`。GitHub Pagesのサブパスがある場合は既存のURLヘルパーを使用します。
- Noto Sans JP、白地、濃紺文字、緑 #94c361、青 #02adebを使用。ロゴ透かしはタイトル付近に限定し、長文の背後には置きません。
- デスクトップは左に目次、右に読みやすい本文幅。モバイルでは目次を本文の前に配置し、横スクロールを抑えます。

## ユーザー確認済みの条件

- Cloudflare Web Analyticsを利用する。
- 情報の受付はメールとメンバー向けDiscord Botのみ。一般利用者向けの登録・コメント・問い合わせフォームは設けない。
- 日本法を準拠法とする。
- 運営団体名はCoMoFell、連絡先は `official@comofell.jp`。
- メンバー情報をMarkdownで管理し、GitHubアイコンと本人が指定したSNSリンクを公開する。

## 公開前に確定する項目

本文は運用方針を定める草案で、法的な適合性が確認された最終版ではありません。次の事項はユーザーの情報がないため未確定です。現時点では `draft: true`、施行日・更新日はnullとしています。

1. 個人情報の取扱いに責任を負う実際の運営者の正式氏名・名称、住所、法人の場合の代表者。プライバシーポリシー第1項の記入欄を確定する。
2. 施行日・最終更新日。日付を確定し、内容確認後に草案表示を外す。
3. メール事業者、Botのホスティング先・実際の取得項目、権限、保管先、保存・削除手順、委託先と国外取扱い。必要な事業者・国・制度等の情報提供や同意手続を実態に合わせて補う。認証情報・Discord ID・問い合わせ内容を公開リポジトリに入れない。
4. プロフィール登録時に公開項目、GitHub履歴が残り得ること、公開停止の依頼方法を示す。Bot未実装の間は利用開始したように公表せず、メールで受け付ける範囲を明示する。
5. Analyticsの本番設定、GitHub画像の配信先、Cloudflareの配信・セキュリティ機能の有無を確認する。Web AnalyticsがCookieを使わないことと、サイト全体・外部サービスで一切Cookieや通信ログが使われないことを混同しない。
6. 人気記事ランキングへの集計利用は方針として記載しているが、集計・反映処理は未実装。実際の公開方法を決める。新たな解析事業者を追加する場合は本文も更新する。
7. イベントごとの申込情報、撮影・配信、フリーWiFiの通信記録等は、実際のサービス内容と収集項目に応じた別の案内を用意する。

請求受付・公開停止・削除・インシデント対応等を実行できる運営体制も合わせて整えます。専門家へ確認を依頼する場合は、この草案と実際のデータフロー・契約事業者の情報をセットで提示すると確認しやすくなります。

## 本文での判断

- 閲覧だけで個人情報処理全体への同意があったとは扱いません。
- 「一切責任を負わない」等の全面免責を置かず、適用法令に従う責任条項にしています。
- リポジトリにはMIT Licenseがあります。個別コンテンツの適用範囲を確認し、利用規約によって既存ライセンスや適法な引用を上書きしません。
- 公式SNSアイコンはローカル配置、SNS投稿・動画の自動埋め込みは行わない前提です。埋め込み追加時には外部送信の記載を見直します。
- 委託・第三者提供・国外取扱いの該当性を一律に断定せず、実態に応じた法令上の手続を行う方針にしています。

## 参照資料

本文は以下の一次資料を確認したうえで、本サイトの方針に合わせて独自に作成しています。法令・サービス仕様は公開時に再確認してください。

- [個人情報保護委員会：個人情報保護法ガイドライン（通則編）](https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/)：利用目的、適正な取扱い、安全管理、保有個人データに関する公表事項や請求対応の整理。
- [個人情報保護委員会：外国にある第三者への提供編](https://www.ppc.go.jp/personalinfo/legal/guidelines_offshore/)：国外での取扱いに関する確認。
- [消費者庁：消費者契約法逐条解説・第8条～第10条](https://www.caa.go.jp/policies/policy/consumer_system/consumer_contract_act/annotations/assets/consumer_system_cms203_230915_12.pdf)：責任を全面的に免除する条項等の問題点。
- [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/)・[技術資料](https://developers.cloudflare.com/web-analytics/about/)：解析にCookie・localStorageを使わない等の説明。配信基盤の通信処理全般を意味するものではありません。
- [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/)：提供事業者の方針。
- [GitHub Pagesのデータ収集](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection)：セキュリティ目的のIPアドレス記録。
- [GitHub General Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)、[Discord Privacy Policy](https://discord.com/privacy)：外部サービスの方針。

## 制作方法

PNGは組み込みimage_genで生成し、[最終プロンプト](prompts.json)を保存します。本文の整合性確認と画像の目視確認を行い、アプリケーションのコードは変更していません。
