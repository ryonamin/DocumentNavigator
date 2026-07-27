---
slug: overview
order: 1
paths:
  - getting-started/overview
---

# Document Navigator とは

このサイトは、Astro の [Content Collections](https://docs.astro.build/) だけで実装された
ドキュメントサイトのテンプレートである。最大の特徴は、**1つの記事が複数の論理経路(paths)を
持てる**こと。同じ記事を「はじめてセットアップする人向けの経路」と「すでに運用している人向けの
経路」など、複数の入り口から案内できる。

いまあなたが見ているこのマニュアル自体も、このサイトが持つ仕組みだけで書かれている。
つまりこのマニュアルは、Document Navigator の実物のサンプルコンテンツでもある。

## 主な機能

- **複数経路ナビゲーション** — 記事の front matter に `paths` を複数書くだけで、
  ナビゲーションツリーの複数箇所から同じ記事にたどり着ける。
  詳しくは[複数経路の追加方法](/docs/multi-path?path=authoring%2Fmulti-path)を参照。
- **経路に応じて変わるパンくず** — 同じ URL の記事でも、どのカードをクリックして来たかで
  パンくずリストの表示が変わる。「パンくず」という言葉自体になじみがない場合は
  [パンくずとは](/docs/what-is-breadcrumb?path=getting-started%2Fwhat-is-breadcrumb)、
  仕組みを知りたい場合は[パンくずの仕組み](/docs/breadcrumbs?path=internals%2Fbreadcrumbs)
  を参照。
- **日英バイリンガル UI** — ヘッダー右上の言語スイッチで、見出し・カード・パンくず・記事本文の
  表示言語を切り替えられる(未選択時はブラウザの言語設定から初期値を決め、選んだあとはその選択が
  ブラウザに保存される)。記事本文は自動翻訳ではなく、`src/content/docs-en/` に対応する `slug` の
  英語版ファイルを置く形で管理している(英語版がまだない記事は日本語のまま表示される)。
- **ハードコードなしのナビゲーション** — トップページやカテゴリページの一覧は、記事を都度
  スキャンして動的に構築される。新しい記事を追加するだけでナビゲーションに反映される。

## まず読むべきページ

- 自分でこのプロジェクトを動かしてみたい場合は[開発環境のセットアップ](/docs/dev-setup?path=getting-started%2Fdev)へ。
- 新しいページを書き足したい場合は[新しいページの追加方法](/docs/add-page?path=authoring%2Fadd-page)へ。
- 内部の仕組みに興味があれば[ナビゲーションツリーの構築](/docs/navigation-model?path=internals%2Fnavigation)へ。
