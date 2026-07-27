---
slug: dev-setup
order: 2
paths:
  - getting-started/dev
---

# 開発環境のセットアップ

このプロジェクトをローカルで動かすための手順である。

## セットアップ

```bash
npm install
npm run dev
```

`npm run dev` を実行すると `http://localhost:4321` でトップページが表示される。
Markdown ファイルや `nav-annotations.yaml` を編集すると自動的に反映される。

## その他のコマンド

| コマンド          | 内容                                      |
| ----------------- | ----------------------------------------- |
| `npm run build`   | 静的サイトとして `dist/` にビルドする     |
| `npm run preview` | ビルド結果をローカルでプレビューする      |
| `npm run check`   | `astro check` による型チェックを実行する |

## ディレクトリの見取り図

- `src/content/docs/*.md` — 記事本体(1記事 = 1ファイル)。
  [front matter リファレンス](/docs/front-matter?path=authoring%2Ffront-matter)を参照。
- `src/content/docs-en/*.md` — 記事本文の英語版。`slug` で対応する `docs` の記事と紐付く
  (省略可。ない記事は日本語のまま表示される)。
- `src/content/nav-annotations.yaml` — カテゴリと記事のバイリンガルなラベル/説明文。
  詳しくは[nav-annotations.yaml と site.yaml](/docs/content-model?path=internals%2Fcontent-model)へ。
- `src/content/site.yaml` — サイト全体のタイトルなど。
- `src/lib/navigation.ts` — ナビゲーションツリーの構築ロジック。
- `src/pages/` — トップページ・カテゴリページ・記事ページの3種類のルート。

物理的なファイルの置き場所と、サイト上のナビゲーション階層は意図的に一致させていない。
ナビゲーションは front matter の `paths` のみを正として構築される。
