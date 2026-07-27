---
slug: add-page
order: 1
paths:
  - authoring/add-page
---

# 新しいページの追加方法

## 手順

1. `src/content/docs/` に新しい `.md` ファイルを作成する(ファイル名は何でもよい。
   ナビゲーション上の位置とは無関係)。
2. front matter に `slug` / `paths`(最低1つ)を書く。`order` は省略可(既定 `0`)。
   各フィールドの詳細は[front matter リファレンス](/docs/front-matter?path=authoring%2Ffront-matter)を参照。
3. `src/content/nav-annotations.yaml` に、その記事の `slug` をキーとしてバイリンガルな
   `label`(記事タイトルとして使われる)を追加する。省略した場合は `paths` の最後の
   セグメントをタイトルケース化した文字列がそのまま表示される。
4. 本文を Markdown で書く。

これだけで以下が自動的に起こる。

- トップページ・カテゴリページのカード一覧に自動的に反映される。記事は
  `getCollection('docs')` で毎回スキャンされるため、一覧をどこかにハードコードする
  必要はない。
- `paths` に指定した経路上にまだ存在しないカテゴリは、自動的に中間カテゴリノードとして
  ナビゲーションツリーに生成される。カテゴリにも `nav-annotations.yaml` でラベルを与えられる
  (与えなければパスのセグメントをタイトルケース化した名前になる)。

## 最小構成の例

```md
---
slug: example
paths:
  - internals/example
---

# Example

本文はここに Markdown で書く。
```

`order` を省略しているので `0` 扱いになり、同じカテゴリ内では基本的に先頭寄りに
ソートされる(同順位はラベルのアルファベット順)。
