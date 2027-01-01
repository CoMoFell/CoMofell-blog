# 更新のしかた

GitHubの画面だけで、サイトの内容を更新する手順です。GitHubにログインし、このリポジトリへの書き込み権限がある状態で始めてください。

- [基本の流れ](#基本の流れ)
- [記事・お知らせを追加する](#記事お知らせを追加する)
- [イベントを追加する](#イベントを追加する)
- [メンバーを追加する](#メンバーを追加する)
- [リンク・SNS・連絡先を変える](#リンクsns連絡先を変える)
- [規約・ポリシーを公開する](#規約ポリシーを公開する)
- [チェックが失敗したとき](#チェックが失敗したとき)

> [!IMPORTANT]
> このリポジトリは誰でも読めます。下書き、公開日時前の記事、消した内容の履歴も見られます。発表前の情報や個人情報は書かないでください。

## 基本の流れ

### 1. ファイルを追加・編集する

**新しく追加する場合**は、次のリンクを開きます。

- [記事を追加](https://github.com/CoMoFell/CoMofell-blog/new/main/src/content/posts)
- [イベントを追加](https://github.com/CoMoFell/CoMofell-blog/new/main/src/content/events)
- [メンバーを追加](https://github.com/CoMoFell/CoMofell-blog/new/main/src/content/members)

上の入力欄にファイル名を入れ、下の欄にこのページの記入例を貼り付けて書き換えます。

**今ある内容を直す場合**は、ファイルを開いて右上の鉛筆のボタンを押します。

ファイル名の決まり:

- 半角の英小文字・数字・ハイフンだけを使い、最後を `.md` にする(例: `first-meetup.md`)
- 記事のファイル名はURLになる(`first-meetup.md` → `https://www.comofell.jp/posts/first-meetup/`)。公開後に変えると、以前のURLは開けなくなる
- `_` で始まるファイルは公開されない(`_template.md` は記入用のひな形)

### 2. PRを作る

1. 右上の **Commit changes...** を押す
2. **Create a new branch for this commit and start a pull request** を選び、**Propose changes** を押す
3. 変更した内容を説明欄に書き、**Create pull request** を押す

同じPRに画像や別のファイルを加えるときは、PRの画面で、タイトルの下に表示されているブランチ名を押します。開いた画面で追加・編集し、次は **Commit directly to the ... branch** を選びます。

### 3. チェックを確認してマージする

1. PRの下のほうで、チェック(`CI / site`)が緑色になるまで待つ
2. **Merge pull request** → **Confirm merge** を押す
3. 数分後に https://www.comofell.jp/ で確認する

チェックが赤色なら、[チェックが失敗したとき](#チェックが失敗したとき)を見てください。

## 記事・お知らせを追加する

保存先: `src/content/posts/`

```md
---
title: "第1回勉強会を開催します"
description: "1月に開催する勉強会のお知らせです。"
pubDate: "2027-01-10T09:00:00+09:00"
tags:
  - "お知らせ"
---

ここに導入文を書きます。

## 見出し

本文を書きます。**太字**や[リンク](https://www.comofell.jp/)も使えます。

- 箇条書き
- 箇条書き
```

| 項目 | 必須 | 書くこと |
| --- | --- | --- |
| `title` | ○ | 記事のタイトル |
| `description` | ○ | 一覧や検索結果に出る短い説明 |
| `pubDate` | ○ | 公開日時。最後の `+09:00` は日本時間を表すので、必ず付ける |
| `tags` | | タグ。記号は `.` `+` `#` `_` `-` だけ使える |
| `author` | | 執筆者。`src/content/members/` のファイル名から `.md` を除いたもの(小文字)。**メンバーのファイルがなければ書かない** |
| `updatedDate` | | 更新した日時 |
| `coverImage` | | 記事の一番上と一覧に出る画像 |
| `coverAlt` | | `coverImage` の内容の説明。画像を使う場合は必須 |

- **「お知らせ」タグを付けた記事**は、ロビーの「最新情報」に載ります。付けない記事は「最新のblog」に載ります。それぞれ新しい2件が表示されます。
- **公開日時を未来にすると予約投稿**になります。その時刻を過ぎたあと、1時間ごとの自動更新で公開されます。GitHubの混雑で遅れることがあります。
- **記事に `draft`(下書き)の項目はありません。** `draft: true` と書いても無視され、公開されます。公開日が決まっていない記事は、PRをマージせずに残しておいてください。

### 画像を入れる

1. 画像のファイル名を、半角の英小文字・数字・ハイフンにする(例: `first-meetup-photo.webp`)
2. 記事のPRのブランチで `src/content/posts/` を開き、**Add file → Upload files** で画像を追加する
3. 記事に書く

本文に入れる場合:

```text
![会場で参加者が発表を聞いている様子](./first-meetup-photo.webp)
```

記事の一番上と一覧に出す場合(`---` の間に追加):

```text
coverImage: "./first-meetup-photo.webp"
coverAlt: "会場で参加者が発表を聞いている様子"
```

- 画像を追加するまで、チェックは失敗します。
- `[ ]` や `coverAlt` には、画像が見えない人にも伝わる説明を書きます。
- 人が写っている写真は、本人の許可を取ってから載せてください。スマートフォンの写真には撮影場所の情報が入っていることがあるので、追加する前に消してください。

## イベントを追加する

保存先: `src/content/events/`

```md
---
title: "第1回 CoMoFell勉強会"
category: "勉強会"
relationships:
  - "organizer"
status: "scheduled"
publishedAt: "2026-12-31T09:00:00+09:00"
startsAt: "2027-01-16T13:00:00+09:00"
endsAt: "2027-01-16T17:00:00+09:00"
location: "オンライン"
url: "https://example.com/event/"
draft: false
---
```

| 項目 | 必須 | 書くこと |
| --- | --- | --- |
| `title` | ○ | イベント名 |
| `category` | ○ | 種類(勉強会、カンファレンス、交流会など) |
| `relationships` | ○ | CoMoFellとの関係。`organizer`(主催)、`sponsor`(協賛)、`watching`(注目)、`attending`(参加)。複数書ける |
| `status` | ○ | `scheduled`(開催予定)、`completed`(開催済み)、`cancelled`(中止)、`postponed`(延期) |
| `publishedAt` | ○ | サイトに載せ始める日時。未来にすると予約になる |
| `startsAt` / `endsAt` | ○ | 開始と終了の日時 |
| `location` | ○ | 会場名、または「オンライン」 |
| `url` | | イベントHPのURL。`https://` で始める |
| `draft` | | `true` なら公開しない。書かなければ公開される |

イベントには本文がありません。詳しい内容は記事に書くか、`url` でイベントHPへ案内してください。

載る場所:

| 場所 | 載るイベント |
| --- | --- |
| Calendar、ロビーの「最新情報」 | 公開したすべてのイベント(最新情報は記事と合わせて新しい2件) |
| ロビーの「次回イベント」、イベントツリーの「次回開催」 | 主催・協賛で `scheduled` のうち、最も近いもの |
| イベントツリーの「開催済みイベント」 | 主催・協賛で `completed` のもの |

### イベントの状態を変える

`src/content/events/` のファイルを開き、`status` を書き換えます。

| 状況 | 変更すること | 結果 |
| --- | --- | --- |
| **終わった** | `status: "completed"` | イベントツリーの「開催済みイベント」に載る |
| **中止になった** | `status: "cancelled"` | 次回イベントから外れ、Calendarに「(中止)」と出る |
| **延期になった** | `status: "postponed"` | 次回イベントから外れ、Calendarに「(延期)」と出る |
| **延期後の日程が決まった** | `startsAt` と `endsAt` を直し、`status: "scheduled"` | 次回イベントに戻る |

- **終わったイベントは、自動では実績に載りません。** 終了後に `completed` へ変えてください。
- 「最新情報」には中止・延期の表示が出ません。中止・延期のときは、「お知らせ」タグの記事も追加してください。

## メンバーを追加する

保存先: `src/content/members/`

```md
---
name: "表示名"
github: "octocat"
roles:
  - "イベント運営"
order: 10
socials:
  - label: "X"
    platform: "x"
    url: "https://x.com/example"
draft: false
---

自己紹介を書きます。
```

| 項目 | 必須 | 書くこと |
| --- | --- | --- |
| `name` | ○ | 表示する名前 |
| `github` | ○ | GitHubのユーザー名。アイコンとGitHubへのリンクは自動で出る |
| `roles` | | 担当や役割 |
| `order` | | 並び順。小さい数字ほど前に出る |
| `socials` | | SNS。`platform` が `x` / `youtube` / `note` / `github` ならアイコンも出る |
| `draft` | | `true` なら公開しない。書かなければ公開される |

> [!IMPORTANT]
> 載せる内容は、必ず本人に確認してください。あとでファイルを消しても、変更履歴には残ります。

## リンク・SNS・連絡先を変える

[`src/data/site.yaml`](https://github.com/CoMoFell/CoMofell-blog/edit/main/src/data/site.yaml) を編集すると、全ページに反映されます。

| 項目 | 内容 |
| --- | --- |
| `navigation` | ヘッダーのメニューと、サイトマップの説明 |
| `footer` | フッターのリンク。公開中の規約は自動で加わる |
| `socials` | 公式SNS |
| `email` | 連絡先のメールアドレス |
| `newsTags` | ロビーの「最新情報」に載せるタグ |

- サイト内のリンクは `"/blog/"` のように、`/` で始めて `/` で終えます。
- サイト外のリンクは `"https://..."` と書きます。
- 行の先頭の空白には意味があります。ほかの行とそろえてください。

公式SNSを追加するときは、最後の `socials: []` を次のように書き換えます。

```yaml
socials:
  - label: "GitHub"
    platform: "github"
    url: "https://github.com/CoMoFell"
```

## 規約・ポリシーを公開する

`src/content/legal/` のプライバシーポリシーと利用規約は、今は草案のため公開されていません。

1. [公開前に確定する項目](../design/legal/README.md#公開前に確定する項目)を確認し、本文を完成させる
2. 本文から「公開前の草案です」の行を消し、施行日・最終更新日などの `[公開時に記入]` を埋める
3. `---` の間を次のように変える

   ```text
   draft: false
   effectiveDate: "2027-01-10T00:00:00+09:00"
   updatedAt: "2027-01-10T00:00:00+09:00"
   ```

**2つのページは互いにリンクしているため、1つのPRで同時に公開してください。** 公開すると、フッターとサイトマップにもリンクが出ます。`effectiveDate` は表示用の日付で、予約公開にはなりません。

## チェックが失敗したとき

PRの赤いチェックの **Details** を押すと、エラーの内容が表示されます。直したファイルを同じブランチに保存すると、チェックは自動でやり直されます。

次の例では、`posts` の `first-meetup.md` にある `pubDate` が間違っています。

```text
posts → first-meetup data does not match collection schema.
  pubDate: 日時は "2027-01-10T09:00:00+09:00" のように、引用符と時差(+09:00)を付けてください
```

| エラーの内容 | 直し方 |
| --- | --- |
| 日時は "2027-01-10T09:00:00+09:00" のように… | 日時を引用符 `"` で囲み、`+09:00` を付ける |
| endsAt は startsAt より後の日時に… | 開始と終了の日時を見直す |
| URLは https:// から始まる形で… | URLを `https://` から書く |
| リンク先は "/blog/" か "https://..." の形で… | `site.yaml` のリンクの書き方を直す |
| タグに使える記号は… | タグから、使えない記号を除く |
| coverImage を使う場合は… | `coverAlt` に画像の説明を書く |
| 公開する(draft: false)には、施行日… | `effectiveDate` に施行日を書く |
| `Required` | 必須の項目が抜けている。項目名の書き間違いも確認する |
| author「…」が src/content/members/ にありません | メンバーのファイルを追加するか、`author` の行を消す。ファイル名と `author` は、どちらも小文字で書く |
| `Could not find requested image` | 画像を追加したか、ファイル名が大文字・小文字まで同じか確認する |

原因がわからないときは、エラーの画面を添えて、PRのコメントで開発担当に相談してください。
