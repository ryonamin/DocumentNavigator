---
slug: content-model
order: 4
paths:
  - internals/content-model
---

# nav-annotations.yaml と site.yaml

`src/content.config.ts` では4つの Content Collection を定義している。

## `docs` コレクション

`src/content/docs/*.md` を読み込む記事本体。スキーマは `slug` / `order` / `paths`。
詳しくは[front matter リファレンス](/docs/front-matter?path=internals%2Fschema)を参照。

## `docsEn` コレクション

`src/content/docs-en/*.md` を読み込む、記事本文の英語版(任意)。`docs` の記事とは
`slug` で対応付ける。スキーマは `slug` のみで、`order` / `paths` はナビゲーションの
関心事なので `docs` 側だけが持つ(重複させない)。対応する英語ファイルがない記事は、
表示言語が英語でも本文は日本語のまま表示される。

## `navAnnotations` コレクション

`src/content/nav-annotations.yaml` を1つのファイルとして読み込む。キーは次のいずれか。

- カテゴリのフルパス(例: `operations/node-prep`) — `label`(バイリンガルな見出し)と
  `intro`(そのカテゴリ自身のページに表示されるリード文)を持てる。
- ルートパス — YAML 上は `"/"` というキーで書く(Astro のファイルローダーが空文字列の
  id を受け付けないため)。`buildCategoryContentMap()` がこれを内部で使う空文字列 `""` に
  変換する。
- 記事の `slug` — `label` のみ。これが記事のタイトルとして使われる。
  front matter に `title` フィールドは存在しないため、バイリンガルなタイトルは
  すべてこのファイルにまとめられている。

```yaml
guides/setup:
  label:
    en: I need to install and configure it
    ja: インストールと初期設定を行いたい
  intro:
    en: Choose the option that matches your situation.
    ja: 状況に近いものを選んでください。

install:
  label:
    en: How to install the toolchain on a fresh machine.
    ja: まっさらな環境にツールチェーンをインストールする。
```

カテゴリのラベルは、単なる名詞ではなく「状況の説明文」として書く運用にしている
(例: 「I need to install and configure it」)。これにより、サイトを巡回する体験が
一覧の目次ではなく「あなたに近いのはどれですか」という診断ツリーのように読める。
エントリを与えなければ、パスの最後のセグメントをタイトルケース化した名前にフォールバックする。

## `site` コレクション

`src/content/site.yaml` は `"main"` という1件だけのシングルトンエントリで、
サイト全体のヘッダータイトル(`siteTitle`)とブラウザタブのタイトル接尾辞
(`titleSuffix`)を持つ。`src/lib/site.ts` の `getSiteConfig()` が読み込む。

## これらを画面に反映しているファイル

- `src/layouts/DocLayout.astro` — `site.yaml` からヘッダーのタイトルを表示し、
  日英切り替えボタンを持つ共通レイアウト。
- `src/components/NavCard.astro` / `NavGrid.astro` — `NavNode` の配列を受け取り、
  カテゴリか記事リーフかを判定してカード一覧を描画する。
- `src/pages/index.astro` / `browse/[...segments].astro` / `docs/[...slug].astro` —
  それぞれトップページ・カテゴリページ・記事ページの3種類のルート。
