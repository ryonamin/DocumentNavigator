# Docs Sample (Astro + Content Collections)

Markdown ベースの階層ナビゲーション付きドキュメントサイトのサンプルである。
Astro の Content Collections とカスタムコンポーネントだけで
「1つの記事が複数の論理経路(paths)を持てる」ナビゲーションを実装している。

## セットアップ手順

```bash
npm install
npm run dev
```

`http://localhost:4321` を開くとトップページが表示される。

その他のコマンド:

```bash
npm run build    # 静的ビルド (dist/ に出力)
npm run preview  # ビルド結果をローカルでプレビュー
npm run check    # astro check による型チェック
```

## ディレクトリ構成

```
src/
  content.config.ts          # docs collection の定義(Zod スキーマ)
  content/
    docs/                    # 記事本体の Markdown(1記事 = 1ファイル)
      install.md             # paths を2つ持つサンプル記事
      config.md
      tuning.md
      overview.md
      node-prep.md
  lib/
    navigation.ts            # paths からナビゲーションツリーを構築するユーティリティ
  layouts/
    DocLayout.astro          # 共通レイアウト(ヘッダー / breadcrumbs / 本文)
  components/
    Breadcrumbs.astro        # パンくずリスト
    NavCard.astro            # カテゴリ/記事へのカードリンク1枚
    NavGrid.astro             # NavCard をグリッド表示
  pages/
    index.astro              # 最上位カテゴリ一覧
    browse/[...segments].astro  # カテゴリページ(下位カテゴリ/記事を一覧表示)
    docs/[...slug].astro     # 記事ページ(Markdown 本文を表示)
  styles/
    global.css               # docs 風のシンプルな見た目(ライト/ダーク対応)
```

物理的なファイル配置(`src/content/docs/*.md`)と、サイト上のナビゲーション階層は
**意図的に一致させていない**。ナビゲーションは front matter の `paths` のみを正として構築する。

## front matter の書き方

```md
---
title: Install
description: Installation guide
slug: install
order: 1
paths:
  - guides/setup/install
  - operations/node-prep/install
---

# Install

本文はここに Markdown で書きます。
```

各フィールドの意味(`src/content.config.ts` で Zod により検証されます):

| フィールド    | 型         | 説明                                                             |
| ------------- | ---------- | ---------------------------------------------------------------- |
| `title`       | `string`   | 記事タイトル。カード・パンくずの最終要素・`<h1>` に使われる      |
| `description` | `string?`  | 一覧カードやページ冒頭に表示される概要文(任意)                 |
| `slug`        | `string`   | `/docs/<slug>` の URL に使われる識別子。ファイル名とは独立       |
| `order`       | `number`   | 同じ階層内での並び順(小さいほど先。省略時 `0`)                 |
| `paths`       | `string[]` | この記事に到達できる論理経路。**1つ以上必須**                    |

`slug` をファイル名と分離しているのは、「物理ディレクトリ構造と論理経路は一致させなくてよい」
という要件のため。ファイルは `src/content/docs/` 直下にフラットに置いてあるが、
`paths` によって好きな階層に配置できる。

## 複数経路を追加する方法

既存記事の `paths` に経路を追記すればOK。

```yaml
paths:
  - guides/setup/install
  - operations/node-prep/install
  - quickstart/install # ← 追加した3つ目の経路
```

保存すると `npm run dev` は自動でこの新しい経路をナビゲーションツリーに反映する
(`guides` → `setup` → `install` のカードに加え、`quickstart` → `install` のカードからも
同じ記事に到達できるようになる)。

## 新規ページの追加方法

1. `src/content/docs/` に新しい `.md` ファイルを作成する。
2. front matter に `title` / `slug` / `paths` (最低1つ)を書く。
3. 本文を Markdown で書く。

これだけで:

- トップページ / カテゴリページのカード一覧に自動的に反映されます(`getCollection('docs')` を
  都度走査しているため、ハードコードされた一覧はどこにもありません)。
- `paths` に指定した経路上に存在しない中間カテゴリは、自動的にカテゴリノードとして
  ナビゲーションツリーに生成される。

## breadcrumbs の仕組み

パンくずは「今どの経路(path context)でこの記事に到達したか」に応じて表示が変わります。

1. **サーバー側(ビルド時)のデフォルト**
   `src/pages/docs/[...slug].astro` は、記事の `paths` 配列の**先頭の要素**を既定の path
   context として使い、`getBreadcrumbs()`(`src/lib/navigation.ts`)でパンくずを生成し
   HTML に埋め込む。これにより **JavaScript が無効でも常に正しいパンくずが表示される**。

2. **クライアント側の上書き(progressive enhancement)**
   カテゴリページ(`browse/[...segments].astro`)や記事一覧のカードは、記事へのリンクに
   `?path=<経路>`(例: `/docs/install?path=operations%2Fnode-prep%2Finstall`)を必ず付与する。
   記事ページには最小限のインライン `<script>` があり、`?path=` がその記事の `paths` に
   含まれる場合だけ、その経路に基づいてパンくずリスト(`#breadcrumbs-list`)を作り直す。
   含まれない/存在しない場合は何もせず、サーバー側で描画された既定のパンくずのまま。

   → 同じ `/docs/install` という URL でも、`guides/setup` 経由でクリックしたときと
   `operations/node-prep` 経由でクリックしたときとで、表示されるパンくずが変わる。

3. **カテゴリページのパンくず**
   カテゴリ(`/browse/...`)はそれぞれのセグメント列に対して一意なので、こちらは
   ビルド時に静的に決定でき、クライアント JS は不要。

## 主要コンポーネント/モジュールの説明

### `src/lib/navigation.ts`

ナビゲーションに関するロジックを集約したユーティリティ。すべて型付き(`NavNode` /
`Breadcrumb` / `DocEntry`)。

- `buildNavigationTree(entries)`: 全記事の全 `paths` を走査し、木構造 (`NavNode`) を構築します。
  同じ記事が複数の `paths` を持つ場合、木の複数箇所に同じ `articleSlug` を持つリーフノードが
  生成される。
- `getChildren(root, path)`: 任意の path 直下の子ノード(カテゴリ or 記事リーフ)一覧を、
  `order` → ラベルの順にソートして返す。
- `getNodeAtPath(root, path)`: 任意の path に対応するノードを取得する。
- `getEntryBySlug(entries, slug)`: front matter の `slug` から記事エントリを引きます。
- `getAllCategoryPaths(entries)`: 全 `paths` から「記事自身ではない、途中のカテゴリ経路」を
  重複なく列挙する。`browse/[...segments].astro` の `getStaticPaths()` で使用する。
- `getBreadcrumbs(root, path)`: 指定した path に対するパンくず配列 (`Breadcrumb[]`) を返す。
  最後の要素だけ `isCurrent: true` になる。

### `src/layouts/DocLayout.astro`

ヘッダー・パンくず・本文コンテナを持つ共通レイアウト。`title` と `breadcrumbs` を props として
受け取る。

### `src/components/Breadcrumbs.astro`

`items: Breadcrumb[]` を `<ol id="breadcrumbs-list">` としてレンダリングする。
`id="breadcrumbs-list"` は記事ページのクライアントスクリプトが DOM を差し替える際の
フックとして使われる。

### `src/components/NavCard.astro` / `NavGrid.astro`

`NavCard` はカテゴリ or 記事へのリンク1枚分のカード。`kind` によって
「Category」/「Article」のバッジ表示を切り替える。`NavGrid` は `NavNode[]` を受け取り、
各ノードがカテゴリか記事リーフ(`articleSlug` の有無)かを判定して適切な `href`
(`/browse/...` または `/docs/...?path=...`)を組み立て、`NavCard` をグリッド表示する。

### ページ

- `src/pages/index.astro`: `getChildren(tree, '')` でルート直下(最上位カテゴリ)を取得し表示。
- `src/pages/browse/[...segments].astro`: `getStaticPaths()` で `getAllCategoryPaths()` から
  全カテゴリ経路を静的生成。各ページは自身の子ノード一覧とパンくずを表示。
- `src/pages/docs/[...slug].astro`: `getStaticPaths()` で全記事を `slug` ごとに静的生成。
  Astro 標準の `render(entry)` で `<Content />` を取得し Markdown 本文を描画。

## コンテンツについて

このプロジェクトが持つドキュメント(`src/content/docs/`)自体が、この
Document Navigator の使い方・内部の仕組みを説明するマニュアルになっている
(トップページの `getting-started` / `authoring` / `internals` から参照できる)。
サンプルデータとしての性格も兼ねており、次の点が実例として確認できる。

- `front-matter` 記事は `authoring/front-matter` と `internals/schema` の
  2経路を持つ。トップページから `ドキュメントを追加・編集したい → front matter一覧` と
  `内部の仕組みを理解したい → スキーマ` のどちらを辿っても同じ記事にたどり着き、
  パンくずの表示だけが経路に応じて変わることを確認できる。
- それ以外の記事(`overview` / `dev-setup` / `add-page` / `multi-path` /
  `navigation-model` / `breadcrumbs` / `content-model`)はそれぞれ単一経路のページ。
