---
slug: multi-path
order: 3
paths:
  - authoring/multi-path
---

# 複数経路の追加方法

既存記事の `paths` に経路を追記するだけでよい。

```yaml
paths:
  - guides/setup/install
  - operations/node-prep/install
  - quickstart/install # ← 追加した3つ目の経路
```

保存すると `npm run dev` は自動でこの新しい経路をナビゲーションツリーに反映する
(`guides` → `setup` → `install` のカードに加え、`quickstart` → `install` のカードからも
同じ記事に到達できるようになる)。同じ Markdown ファイルを複製する必要はない。

## 実例

いま読んでいる[front matter リファレンス](/docs/front-matter?path=authoring%2Ffront-matter)は、
まさにこの仕組みを使って `authoring/front-matter` と `internals/schema` の2経路を持っている。
`src/content/docs/front-matter.md` の front matter を見ると、`paths` に2行書かれているだけで、
特別なコードは何も書いていないことが確認できる。

## 注意点

- `order` はフィールドが1つしかないため、記事全体で共通の並び順になる。経路ごとに
  別々の並び順を持たせることはできない。
- 記事タイトル(`nav-annotations.yaml` の `label`)も経路によらず共通の1つである。
  経路ごとに見出しを変えたい場合は、経路自体を別記事として分けるほうが適切。
- パンくずは経路ごとに変わるが、記事本文(Markdown)自体は経路によって変化しない。
  経路に応じた案内文を出したい場合は、本文中でリンク先を案内する程度にとどめるのがよい。
