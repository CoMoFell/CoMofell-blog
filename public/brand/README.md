# 配信するブランド素材

- `comofell.png`：ユーザー提供のCoMoFell元ロゴ。ファイル自体は変更せず、ヘッダーではCSSの表示枠でシンボル・文字部分を配置。
- `../favicon.png`・`../apple-touch-icon.png`：`comofell.png` のマーク部分を切り出して縮小した、タブとホーム画面用のアイコン。色と形は変更していない。
- `social/`：`design/profile/brand-assets/selected/` に保存した公式配布のGitHub・X・YouTube・noteのPNG。元ファイルをそのままコピー。配布元と条件は同フォルダーの親にあるREADME・sources.jsonを参照。
- フォントはnpmパッケージ `@fontsource-variable/noto-sans-jp` のNoto Sans JP(必要な文字だけ読み込む分割版)を利用。`public/fonts/LICENSE.txt` に埋め込み表記、`public/fonts/OFL.txt` にライセンス全文を掲載。OFLの確認元：https://raw.githubusercontent.com/google/fonts/main/ofl/notosansjp/OFL.txt

ロゴ・商標・フォントの個別条件は、リポジトリのソフトウェア用MIT Licenseと区別して扱います。
