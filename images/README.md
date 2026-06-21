# 画像の差し替えガイド

現在、写真部分はすべて CSS のグラデーション（プレースホルダー）で表示しています。
本物の写真に差し替える手順は以下のとおりです。

---

## 1. ヒーロー（トップの大きなビジュアル）

`css/style.css` の `.hero-media` を編集します。

```css
.hero-media {
  background:
    linear-gradient(180deg, rgba(20,28,26,0.20), rgba(20,28,26,0.35)),
    url("../images/hero.jpg");   /* ← この1行を追加 */
  background-size: cover;
  background-position: center;
}
```

- 推奨サイズ: 横 2000px 以上、容量はできれば 500KB 以下に圧縮
- 上に文字が乗るので、やや暗め・落ち着いた写真が向いています

---

## 2. 体験メニューの写真（2枚）

`index.html` 内の `<div class="exp-figure">…</div>` を `<img>` に置き換えるのが簡単です。

```html
<div class="exp-figure">
  <img src="images/experience-01.jpg" alt="ナマズ釣り体験" />
</div>
```

または CSS の `.exp-figure` / `.exp-card:nth-child(2) .exp-figure` の
`background` を `url("../images/experience-01.jpg")` に変更してもOKです。

- 推奨サイズ: 横 1000px 程度、比率 4:3

---

## 推奨ファイル名（任意）

| 用途              | ファイル名例           |
|-------------------|------------------------|
| ヒーロー          | `hero.jpg`             |
| ナマズ釣り体験    | `experience-01.jpg`    |
| ミミズぶっ込み    | `experience-02.jpg`    |

写真を差し替えると、デザインはそのままに一気に雰囲気が出ます。
