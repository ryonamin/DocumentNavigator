---
slug: front-matter
order: 2
paths:
  - authoring/front-matter
  - internals/schema
---

# front matter リファレンス

> このページは「ドキュメントを追加・編集したい → front matter」と
> 「内部の仕組みを理解したい → スキーマ」の**2つの経路**からたどり着けるように、
> front matter の `paths` に2つの値を設定してある。上部のパンくずは、あなたが
> どちらのカードをクリックしてここに来たかによって表示が変わる。これが
> Document Navigator の中心機能である「複数経路ナビゲーション」の実例である。

各フィールドの意味は `src/content.config.ts` の Zod スキーマで検証される。

| フィールド | 型         | 必須 | 説明                                                                 |
| ---------- | ---------- | ---- | --------------------------------------------------------------------- |
| `slug`     | `string`   | ✅   | `/docs/<slug>` の URL に使う識別子。ファイル名とは独立している。      |
| `order`    | `number`   |      | 同じ階層内での並び順(小さいほど先)。省略時は `0`。                  |
| `paths`    | `string[]` | ✅   | この記事に到達できる論理経路。**1つ以上必須**。                       |

`title` という front matter フィールドは存在しない。記事のバイリンガルなタイトルは、
front matter ではなく `src/content/nav-annotations.yaml` に `slug` をキーとして書く
(詳しくは[nav-annotations.yaml と site.yaml](/docs/content-model?path=internals%2Fcontent-model)を参照)。
これはバイリンガルなコピーを1箇所にまとめるための設計である。

## 例

```md
---
slug: install
order: 1
paths:
  - guides/setup/install
  - operations/node-prep/install
---

# Install

本文はここに Markdown で書く。
```

`paths` に経路を追加する具体的な手順は
[複数経路の追加方法](/docs/multi-path?path=authoring%2Fmulti-path)にまとめてある。
