---
slug: navigation-model
order: 1
paths:
  - internals/navigation
---

# ナビゲーションツリーの構築

ナビゲーションに関するロジックは `src/lib/navigation.ts` に集約されている。
サイト構造をどこかにハードコードするのではなく、全記事の front matter だけから
毎回ツリーを組み立て直す設計になっている。

## `NavNode`

ツリーの1ノードを表す型。ノードは「カテゴリ」(子を持つが `articleSlug` を持たない)
か「記事へのリーフ」(`articleSlug` を持つ)のどちらかである。1つの記事が複数の
`paths` を持つ場合、同じ `articleSlug` を持つリーフノードがツリーの複数箇所に生成される。

```ts
interface NavNode {
  segment: string;       // 最後のパスセグメント。例: "setup"
  path: string;           // ルートからのフルパス。例: "guides/setup"
  label: string;          // 表示ラベル(英語)
  labelJa: string;        // 表示ラベル(日本語)
  intro?: string;         // カテゴリ自身のページに表示されるリード文
  articleSlug?: string;   // 記事リーフの場合のみセットされる
  order: number;          // ソート用のキー
  children: Map<string, NavNode>;
}
```

## 主な関数

- `buildNavigationTree(entries, categoryContent)` — 全記事の全 `paths` を走査してツリーを
  構築する。`categoryContent`(`nav-annotations.yaml` から作った Map)があれば、各ノードに
  バイリンガルなラベル・イントロを適用する。
- `getChildren(root, path)` — 任意のパス直下の子ノード一覧を、`order` → ラベルの順に
  ソートして返す。トップページやカテゴリページのカード一覧はこの関数の戻り値をそのまま
  `NavGrid` に渡している。
- `getNodeAtPath(root, path)` — 任意のパスに対応するノードを取得する。
- `getEntryBySlug(entries, slug)` — front matter の `slug` から記事エントリを引く。
- `getAllCategoryPaths(entries)` — 全 `paths` から、記事自身ではない中間カテゴリ経路を
  重複なく列挙する。`src/pages/browse/[...segments].astro` の `getStaticPaths()` が
  静的ページを生成するために使う。
- `getBreadcrumbs(root, path)` — 指定したパスに対するパンくず配列を返す。
  仕組みの詳細は[パンくずの仕組み](/docs/breadcrumbs?path=internals%2Fbreadcrumbs)を参照。

## 並び順の決め方

カテゴリノードの `order` は自分自身の子孫のうち最小の `order` を伝播させたもの
(`computeCategoryOrder`)。そのため、あるカテゴリの中に `order: 1` の記事があれば、
そのカテゴリ自体も他の兄弟カテゴリより先にソートされる。
