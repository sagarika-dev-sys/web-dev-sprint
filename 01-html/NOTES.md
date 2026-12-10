# HTML Cheat Sheet (Modules 3–6)

> **VS Code Shortcut:** Type `!` and press `Enter` inside an empty `.html` file to generate the full HTML boilerplate automatically.

---

## 1. Text & Formatting Tags
| Tag | What It Does | Quick Note |
| :--- | :--- | :--- |
| `<h1>` to `<h6>` | Headings | `<h1>` is largest/main title (use once per page); `<h6>` is smallest. |
| `<p>` | Paragraph | Block of normal text; adds automatic space above and below. |
| `<br>` | Line Break | Forces text onto a new line (self-closing, no `</br>`). |
| `<hr>` | Horizontal Rule | Draws a horizontal divider line across the page. |
| `<b>` / `<strong>` | Bold text | Use `<strong>` when the text is actually important. |
| `<i>` / `<em>` | Italic text | Use `<em>` for emphasis. |
| `<sup>` / `<sub>` | Superscript / Subscript | Example: `2<sup>nd</sup>` → 2ⁿᵈ, `H<sub>2</sub>O` → H₂O. |

---

## 2. Links, Images & Lists
| Tag | Syntax Example | Key Attributes |
| :--- | :--- | :--- |
| `<a>` (Link) | `<a href="https://google.com" target="_blank">Google</a>` | `href` = URL; `target="_blank"` opens in a new tab. |
| `<img>` (Image) | `<img src="pic.jpg" alt="Profile photo" width="200">` | `src` = file path or URL; `alt` = fallback text if image fails. |
| `<ul>` | Unordered List (bullet points) | Wrap each item inside `<li>...</li>`. |
| `<ol>` | Ordered List (1, 2, 3...) | Wrap each item inside `<li>...</li>`. |

---

## 3. Block vs. Inline & Semantic Layout
* **Block elements** (`<p>`, `<h1>`, `<div>`, `<section>`): Take up the **full width** available and always start on a new line.
* **Inline elements** (`<a>`, `<img>`, `<span>`, `<b>`): Take up **only as much width as needed** and sit side by side.
* **`<div>` vs `<span>`:** Both are generic containers used for styling—`<div>` is block, `<span>` is inline.
* **Semantic Tags** (better than `<div>` for SEO(search engine optimization) & readability):
  * `<header>` — Top banner/intro area
  * `<nav>` — Navigation links
  * `<main>` — Primary unique content of the page
  * `<section>` — Thematic group of content
  * `<article>` — Standalone content (blog post, card)
  * `<footer>` — Bottom copyright/contact info

---

## 4. Common HTML Entities
Used when a character is reserved in HTML or isn't on your keyboard:
* `&lt;` → `<` | `&gt;` → `>` | `&amp;` → `&`
* `&nbsp;` → non-breaking space | `&copy;` → © | `&hearts;` → ♥

---

## 5. Tables
```html
<table>
  <caption>Weekly Schedule</caption>
  <thead>
    <tr>
      <th>Day</th>
      <th colspan="2">Tasks</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Day 1</td>
      <td>HTML</td>
      <td>1 LC + 1 CF</td>
    </tr>
  </tbody>
</table>
```
* `<tr>` = Table Row | `<th>` = Header Cell (bold) | `<td>` = Data Cell
* `colspan="2"` merges 2 columns horizontally; `rowspan="2"` merges 2 rows vertically.

---

## 6. Forms
```html
<form action="/submit" method="POST">
  <label for="username">Name:</label>
  <input type="text" id="username" name="user" placeholder="Enter name" required>

  <input type="radio" id="fe" name="role" value="frontend">
  <label for="fe">Frontend</label>

  <input type="checkbox" id="cpp" name="skills" value="cpp">
  <label for="cpp">C++</label>

  <select name="year">
    <option value="2">2nd Year</option>
    <option value="3">3rd Year</option>
  </select>

  <textarea name="bio" rows="3" placeholder="About you..."></textarea>
  <button type="submit">Submit</button>
</form>
```
* **Always pair `<label for="x">` with `id="x"`** so clicking the text selects the input.
* **The `name` attribute is mandatory for backends**—without it, the input's data won't be sent when submitted.
* **Radio buttons** must share the exact same `name` attribute so only one can be selected at a time.

---

## 7. My Personal Notes & Mistakes
*mistake in using imagee and video tag with alt option and controls respectively. 
confusion in name, id , label and value.
*
-
