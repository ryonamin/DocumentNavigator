---
slug: breadcrumbs
order: 3
paths:
  - internals/breadcrumbs
---

# パンくずの仕組み

> そもそも「パンくず」が何かを知りたい場合は先に
> [パンくずとは](/docs/what-is-breadcrumb?path=getting-started%2Fwhat-is-breadcrumb)
> を参照。このページはその仕組み(実装)の説明。

パンくずは「今どの経路(path context)でこの記事に到達したか」に応じて表示が変わる。
これは `src/pages/docs/[...slug].astro` の中で、サーバー側の既定値とクライアント側の
上書きを組み合わせて実現している。

## 1. サーバー側(ビルド時)の既定値

記事ページは、front matter の `paths` 配列の**先頭の要素**を既定の path context として使い、
`getBreadcrumbs()`(`src/lib/navigation.ts`)でパンくずを生成して HTML に埋め込む。
これにより **JavaScript が無効な場合でも常に正しいパンくずが表示される**。

## 2. クライアント側の上書き(progressive enhancement)

カテゴリページやカード一覧(`NavGrid` / `NavCard`)は、記事へのリンクに必ず
`?path=<経路>` を付与する(例: `/docs/front-matter?path=internals%2Fschema`)。

記事ページには最小限のインライン `<script>` が埋め込まれており、`?path=` がその記事の
`paths` に含まれる場合だけ、その経路に基づいてパンくずリスト(`id="breadcrumbs-list"`)を
DOM 上で作り直す。含まれない、あるいは `?path=` が存在しない場合は何もせず、
サーバー側で描画された既定のパンくずのままになる。

→ 同じ `/docs/front-matter` という URL でも、`authoring/front-matter` 経由でクリックした
ときと `internals/schema` 経由でクリックしたときとで、表示されるパンくずが変わる。
実際に[front matter リファレンス](/docs/front-matter?path=authoring%2Ffront-matter)を
別々の経路から開いて確かめられる。

## 3. カテゴリページのパンくず

カテゴリページ(`/browse/...`)はそれぞれのセグメント列に対して一意なので、こちらは
ビルド時に静的に決定でき、クライアント JS は不要。

## 関連コンポーネント

- `src/components/Breadcrumbs.astro` — `items: Breadcrumb[]` を
  `<ol id="breadcrumbs-list">` としてレンダリングする。この `id` が、クライアント
  スクリプトが DOM を差し替える際のフックになっている。
- `src/layouts/DocLayout.astro` — ヘッダー・パンくず・本文コンテナを持つ共通レイアウト。
