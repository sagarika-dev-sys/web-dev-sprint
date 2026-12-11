# CSS (cascading style sheets)
*  Its a language used to describe style of a document
# Module 7: CSS Part 1 (Getting Started)

## 1. Ways to Add CSS (Priority & Interview Notes)
Priority order from **highest to lowest**: **Inline > Internal (`<style>`) > External (`.css`)** *(assuming equal selector specificity)*.

* **Inline Style (`<p style="color: red;">`):** Highest priority, so it overrides other stylesheets, but avoided in production because it mixes structure with styling, duplicates code, and makes maintenance painful.
* **Internal `<style>` Tag (inside `<head>`):** Cleaner than inline styles for a single document, but still rejected for real projects because styles cannot be reused across multiple HTML pages.
* **External Stylesheet (`.css` file — Best Practice):** Lowest priority among the three, yet preferred in industry because it separates HTML from CSS, allows browser caching, and styles an entire multi-page website from one file.

### Linking External Stylesheet (inside `<head>` of `index.html`)
```html
<link rel="stylesheet" href="style.css">
```

---

## 2. `color` & `background-color` Properties
* **`color`:** Sets the foreground (text) color of an element.
* **`background-color`:** Sets the background fill color behind an element's content and padding.

---

## 3. Color Systems
| System | Syntax & Range | Examples |
| :--- | :--- | :--- |
| **RGB Ratios** | `rgb(red, green, blue)` — each channel ranges from `0` (none) to `255` (full intensity). | Black: `rgb(0, 0, 0)`<br>White: `rgb(255, 255, 255)`<br>Green: `rgb(0, 128, 0)` |
| **Hexadecimal (Hex)** | `#RRGGBB` — base-16 (`0–9`, `a–f`) shorthand for RGB pairs (`00` = `0`, `ff` = `255`). | Black: `#000000` (or `#000`)<br>White: `#ffffff` (or `#fff`)<br>Brown: `#a52a2a` |

---

## 4. Text Properties
| Property | Common Values | What It Controls |
| :--- | :--- | :--- |
| **`text-align`** | `left`, `right`, `center`, `justify` | Horizontal alignment of text relative to its parent container (not the whole screen unless the parent spans full width). |
| **`font-weight`** | `normal` (`400`), `bold` (`700`), `100`–`900` | Thickness/boldness of characters (depends on weights supported by the chosen font). |
| **`text-decoration`** | `underline`, `overline`, `line-through`, `none` | Adds or removes lines on text (use `none` to strip default underlines from `<a>` links; supports style/color like `wavy red underline`). |
| **`line-height`** | `1.5`, `30px`, `normal` | Vertical height of each line box (controls spacing between lines of text). |
| **`letter-spacing`** | `2px`, `normal`, `-0.5px` | Horizontal gap between individual characters. |
| **`font-size`** | `16px`, `1.5rem`, `120%` | Size of the text (most browsers default root text to `16px`). |

---

## 5. Units in CSS (Basics)
* **Absolute (`px`):** Fixed pixel size; predictable and independent of parent elements, though it does not scale automatically with user font settings.
* **Relative (`%`, `em`, `rem`):** Scales relative to another value—`%` and `em` usually depend on the parent element, while `rem` scales relative to the root `<html>` font size.

---

## 6. `font-family` & Backup Family
```css
body {
  font-family: Georgia, "Times New Roman", serif;
}
```
* **1-Liner:** The browser checks fonts from left to right and falls back to the generic **backup family** (`serif`, `sans-serif`, or `monospace`) at the end so text still renders cleanly if earlier fonts are not installed on the user's device.





---

# Module 8: CSS Part 2 (Selectors, Specificity & Inheritance)

## 1. Basic & Descendant Selectors
| Selector | Syntax | Targets |
| :--- | :--- | :--- |
| **i. Universal** | `* { ... }` | Every element in the entire HTML document. |
| **ii. Element** | `p { ... }` | All elements of that specific tag name (e.g., all `<p>` tags). |
| **iii. ID** | `#login { ... }` | The single unique element with `id="login"`. |
| **iv. Class** | `.btn { ... }` | All elements sharing `class="btn"` (reusable across tags). |
| **v. Descendant** | `div p { ... }` | Any `<p>` nested **anywhere** inside a `<div>` (children, grandchildren, etc.). |

---

## 2. Adjacent Sibling Combinator (`+`)
* **Syntax:** `h3 + p { ... }`
* Selects the element (`<p>`) that comes **immediately after** `<h3>` and shares the exact same parent.

## 3. Child Combinator (`>`)
* **Syntax:** `div > p { ... }`
* Selects only **direct children** (`<p>`) of `<div>`, ignoring deeper grandchildren.

## 4. Attribute Selector (`[attr="val"]`)
* **Syntax:** `input[type="text"] { ... }` or `input[type="password"] { ... }`
* Selects elements based on the presence or exact value of an HTML attribute.

---

## 5. Pseudo-Classes (`:`)
Keywords added to a selector to style a specific **state** of an element:

* **i. `:hover`** — Applies when the mouse pointer moves over an element.
  * *Specificity note:* A pseudo-class carries the same specificity weight as a **class** (`0, 1, 0`), so `button:hover` (`0, 1, 1`) automatically overrides `button` (`0, 0, 1`). However, an `#id` selector (`1, 0, 0`) will still overpower a bare `button:hover` unless you write `#myBtn:hover`.
* **ii. `:active`** — Applies during the exact moment an element is being clicked/pressed down.
* **iii. `:checked`** — Applies to a radio button or checkbox that is currently toggled on (often paired with `+ label` like `input[type="radio"]:checked + label`).
* **iv. `:nth-of-type(n)`** — Matches elements based on their position among siblings of the **same tag** (e.g., `div:nth-of-type(2n)` targets every 2nd `<div>`; `div:nth-of-type(2)` targets only the 2nd `<div>`).

---

## 6. Pseudo-Elements (`::`)
Keywords added to a selector to style a specific **part** of an element:

* **i. `::first-letter`** — Styles only the first letter of a block element (e.g., drop-cap effect on `h1::first-letter`).
* **ii. `::first-line`** — Styles only the first rendered line of text in a block element (adapts as screen width changes).
* **iii. `::selection`** — Styles the portion of text highlighted/selected by the user's cursor (e.g., custom highlight `background-color`).

---

## 7. What is Cascade in CSS?
The **Cascade** is the browser's algorithm for resolving conflicts when multiple CSS rules target the same element. If two rules have the **same specificity**, the rule written **later (lower down)** in the stylesheet wins.

---

## 8. Selector Specificity (`ID > Class > Element`)
Specificity is calculated as a 3-digit score: **(IDs, Classes/Attributes/Pseudo-classes, Elements/Pseudo-elements)**.

| Selector | Score `(ID, Class, Element)` | Rank |
| :--- | :---: | :--- |
| `#header .nav a` | `(1, 1, 1)` | Highest (1 ID beats any number of classes) |
| `.nav li:hover` | `(0, 2, 1)` | 2nd (1 class + 1 pseudo-class + 1 element) |
| `div p` | `(0, 0, 2)` | 3rd (2 elements) |
| `p` | `(0, 0, 1)` | Lowest (1 element) |

* **Inline styles** beat all of the above (`1, 0, 0, 0`).
* **Tie-breaker:** When two selectors have the exact same specificity score (e.g., `.box` and `.card` on the same element), the