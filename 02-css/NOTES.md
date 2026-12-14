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
* **Tie-breaker:** When two selectors have the exact same specificity score (e.g., `.box` and `.card` on the same element), the the **cascade** takes over and the **last rule declared** wins.

---

## 9. Use of `!important`
```css
h2 {
  background-color: blue !important;
}
```
* Marks a declaration as the **most specific rule possible**, overriding IDs, later cascade rules, and even inline styles.
* **Interview/Best-Practice Note:** Avoid using `!important` in normal code because it breaks the natural cascade and makes debugging large stylesheets painful—reserve it only for overriding stubborn third-party/library styles.

---

## 10. Inheritance in CSS
Child elements automatically inherit certain styling properties (mostly **text properties** like `color`, `font-family`, `font-size`, `text-align`) from their parent element.

* **Non-inheritable properties:** Layout and box-model properties (`border`, `margin`, `padding`, `width`, `height`, `background-color`) do **not** inherit automatically.
* **Non-inheritable elements:** Form elements like `<input>`, `<button>`, and `<textarea>` do **not** inherit `background-color`, `color`, or `font` from their parent container by default—to force them to inherit, explicitly set `background-color: inherit;` (or `color: inherit;`).




---

# Module 9: CSS Part 3 (Box Model, Display & Units)

## 1. CSS Box Model
Every HTML element is rendered as a rectangular box made of 4 layers: **Content → Padding → Border → Margin**.

```text
+-----------------------------+                 +-------------------+
|            Width            |                 |                   |
|         <--------->         |                 |                   |
|       ^ +---------+         |     Margin      |                   |
|       | |         |         |  <----------->  |   Adjacent Box    |
|Height | | content |         |                 |                   |
|       | |         |         |                 |                   |
|       v +---------+         |                 |                   |
|              ^              |                 |                   |
|              | Padding      |                 |                   |
|              v              |                 |                   |
+-----------------------------+                 +-------------------+
Border
```

* **Content (`width` & `height`):** Inner area holding text or images.
* **Padding:** Transparent space *inside* the border (between content and border).
* **Border:** Line wrapping around the padding and content.
* **Margin:** Transparent space *outside* the border (separating two adjacent boxes).

---

## 2. Border Properties
* **Border Shorthand (`width | style | color`):**
  ```css
  border: 2px solid black;
  ```
* **Individual Border Sides:** Style one side at a time using `border-top`, `border-right`, `border-bottom`, or `border-left` (e.g., `border-left: 4px dashed blue;`).
* **`border-radius`:** Rounds the corners of a box.
  * `border-radius: 10px;` → rounded corners.
  * `border-radius: 50%;` → turns a square (`width == height`) into a **circle**.
  * Individual corners: `border-top-right-radius: 15px;`.

---

## 3. Padding Shorthands
| Pattern | Syntax | Applies To |
| :--- | :--- | :--- |
| **i. 1 value (all 4 sides)** | `padding: 50px;` | Top, Right, Bottom, Left = `50px` |
| **ii. 2 values** | `padding: 1px 2px;` | Top & Bottom = `1px` \| Left & Right = `2px` |
| **iii. 3 values** | `padding: 1px 2px 3px;` | Top = `1px` \| Left & Right = `2px` \| Bottom = `3px` |
| **iv. 4 values (clockwise)** | `padding: 1px 2px 3px 4px;` | Top = `1px` \| Right = `2px` \| Bottom = `3px` \| Left = `4px` |

*(Individual sides: `padding-top`, `padding-right`, `padding-bottom`, `padding-left`.)*

---

## 4. Margin & Its Shorthands
Controls spacing **outside** the border between elements. Uses the exact same 1–4 value shorthand rules as padding:

| Pattern | Syntax Example | Applies To |
| :--- | :--- | :--- |
| **i. 1 value (all 4 sides)** | `margin: 20px;` | All 4 sides = `20px` |
| **ii. 2 values** | `margin: 10px 30px;` | Top & Bottom = `10px` \| Left & Right = `30px` |
| **iii. 3 values** | `margin: 10px 20px 40px;` | Top = `10px` \| Left & Right = `20px` \| Bottom = `40px` |
| **iv. 4 values (clockwise)** | `margin: 20px 1em 40px 2em;` | Top = `20px` \| Right = `1em` \| Bottom = `40px` \| Left = `2em` |

*(Quick tip: `margin: 0 auto;` horizontally centers a fixed-width block element inside its parent.)*

---

## 5. `display` Property
* **i. `display: inline`:** Elements sit on the same line; ignore `width`, `height`, and vertical margins.
* **ii. `display: block`:** Forces a new line and stretches across the full available width.
* **iii. `display: inline-block`:** Best of both—sits side-by-side in a single line **and** respects `width`, `height`, `padding`, and vertical `margin`.
* **iv. `display: none`:** Completely hides the element and removes it from the page layout (takes zero space).

### Block vs. Inline Conclusions
| Block | Inline |
| :--- | :--- |
| Always starts on a new line. | Does not start on a new line. |
| Takes up as much horizontal space as possible (full width of container or viewport). | Only uses as much horizontal space as required by its content. |
| Respects `width` and `height` CSS properties. | Does **not** accept `width` and `height` CSS properties. |
| Horizontal and vertical margins both work. | Margins work horizontally, but **not** vertically. |
| Padding works cleanly on all 4 sides. | Padding works on all sides, but top & bottom padding may overlap surrounding elements. |

---

## 6. Relative Units: `em` vs. `rem`
* **`em`:** Relative to the **`font-size` of the parent** (for `font-size`) or the **element's own `font-size`** (for properties like `padding` and `margin`).
* **`rem` (Root `em`):** Always relative to the **`font-size` of the root `<html>` element** (browser default: `16px`, so `2rem = 32px` everywhere).

### Disadvantage of `em` — The Snowball Effect
When elements with `font-size: 2em` are nested inside each other (e.g., `div > div > div`), each child multiplies its parent's already-scaled size (`16px` → `32px` → `64px` → `128px`), causing sizes to blow up or shrink uncontrollably. **Fix:** Use **`rem`** so every element scales consistently off one fixed root size.

> **Interview Gotcha (Why `<li>` Bullets Disappear with `display: inline`):**
> * **Q:** When you change `<li>` elements to `display: inline` to align a list in a single horizontal line, why do the bullet points vanish?
> * **A:** By default, `<li>` elements have `display: list-item` (not `block`), which is the specific display mode that generates the bullet marker (`::marker`). Overriding it to `display: inline` (or `inline-block`) removes `list-item` behavior, so the browser stops rendering the bullets.


---

# Module 10: CSS Part 4 (Effects, Transforms & Positioning)

## 1. Alpha Channel vs. `opacity`
| Property | Syntax Example | What It Affects |
| :--- | :--- | :--- |
| **Alpha Channel** | `background-color: rgba(255, 0, 0, 0.5);`<br>*(or `rgb(255, 0, 0, 0)` / 8-digit hex `#ff000080`)* | Sets transparency (`0` = hidden, `1` = fully visible) **only for that specific color** (e.g., background fades while child text stays 100% solid). |
| **`opacity`** | `opacity: 0.5;` | Sets transparency (`0` to `1`) for the **entire element and all its children** (text, borders, buttons, images all fade together). |

---

## 2. CSS Transitions
Smoothly animates an element from one CSS state to another (most commonly paired with `:hover`) instead of snapping instantly.

```css
div {
  height: 100px;
  width: 100px;
  background-color: teal;
  transition: 2s; /* applies to all animatable properties */
}

div:hover {
  background-color: coral;
  border-radius: 50%;
}
```

### Transition Shorthand (For a Specific Property)
```css
/* property | duration | timing-function | delay */
transition: margin-top 2s ease-in-out 0.2s;
```
* **`transition-property`:** Specific property to animate (e.g., `background-color`, `transform`, or `all`).
* **`transition-duration`:** How long the animation takes (`s` or `ms`).
* **`transition-timing-function`:** Controls the speed curve over time (`linear`, `ease`, `ease-in`, `ease-out`, `ease-in-out`, `steps()`, `cubic-bezier()`). *(Check MDN's `transition-timing-function` docs to preview the exact acceleration curves.)*
* **`transition-delay`:** Wait time before the transition begins.

---

## 3. CSS `transform`
Visually rotates, scales, moves, or skews an element without disturbing the layout of surrounding elements.

| Function | Example | Behavior |
| :--- | :--- | :--- |
| **i. `rotate`** | `transform: rotate(45deg);` | Spins the element clockwise (`+deg`) or counter-clockwise (`-deg`). |
| **ii. `scale`** | `transform: scale(1.5);`<br>`transform: scale(0.5, 2);` | Resizes element (`> 1` enlarges, `< 1` shrinks). Also supports `scaleX()` and `scaleY()`. |
| **iii. `translate`** | `transform: translate(50px, -20px);` | Moves element along the X (right/left) and Y (down/up) axes. Also supports `translateX()` and `translateY()`. |
| **iv. `skew`** | `transform: skew(30deg);` | Tilts/slants the element along the X or Y axis (`skewX()`, `skewY()`). |

*(Tip: Combine multiple transforms in one line separated by spaces, e.g., `transform: rotate(20deg) scale(1.1);` — writing two separate `transform` rules will overwrite the first one.)*

---

## 4. `box-shadow`
Adds a drop shadow around an element's frame.

```css
/* x-offset | y-offset | blur-radius | color */
box-shadow: 2px 4px 10px rgba(0, 0, 0, 0.3);
```
* **`x-offset`:** Horizontal shift (`+` right, `-` left).
* **`y-offset`:** Vertical shift (`+` down, `-` up).
* **`blur-radius`:** Higher value = softer, wider blur (`0` = sharp edge).
* **`color`:** Shadow color (usually semi-transparent black via `rgba`).

---

## 5. `background-image` & `background-size`
```css
.banner {
  background-image: url("photo.jpg");
  background-size: cover;
}
```
| `background-size` Value | Behavior |
| :--- | :--- |
| **`contain`** | Scales the image so the **entire image fits** inside the box without cropping (may leave empty space or tile/repeat). |
| **`cover`** | Scales the image to **fill the entire box** with zero empty space (may crop edges to preserve aspect ratio). |
| **`auto`** | Displays the image at its original natural dimensions (clips if larger than the box, repeats if smaller). |

---

## 6. `position` Property
Controls how an element is placed in the document and whether `top`, `right`, `bottom`, and `left` offsets apply.

| Value | Behavior |
| :--- | :--- |
| **i. `static`** | **Default.** Follows normal document flow; `top`, `right`, `bottom`, `left` have **no effect**. |
| **ii. `relative`** | Offset relative to its **own normal spot** (its original space stays reserved in the layout). Also acts as the positioning anchor for `absolute` child elements. |
| **iii. `absolute`** | Removed from normal flow (leaves no gap); positioned relative to its **nearest positioned (`non-static`) ancestor** (or the document itself if none exists). |

*(Classic example — Smiley Face: Give the circular face `position: relative`, then place the eyes and mouth inside it with `position: absolute` and exact `top`/`left` coordinates so they lock cleanly onto the face.)*


---

# Module 11: CSS Part 5 (Flexbox)

> **Activate Flexbox:** Add `display: flex;` to the parent (**flex container**) — its direct children automatically become **flex items**.

## 1. Main Axis vs. Cross Axis
Flexbox is a 1D layout model that aligns items along two perpendicular axes:

```text
                       cross axis start
                              |
                              v
                  +-----------------------+
                  |  [ 1 ]  [ 2 ]  [ 3 ]  |
main axis  ------>|-----------------------|------>
                  |           |           |
                  +-----------------------+
                              v
                        cross axis end
```

* **i. Main Axis:** The primary direction flex items are laid out (default: **horizontal**, left → right). Controlled by `justify-content`.
* **ii. Cross Axis:** Perpendicular to the main axis (default: **vertical**, top → bottom). Controlled by `align-items`, `align-content`, and `align-self`.
* **Key Rule:** Changing `flex-direction` to `column` **swaps the axes** (Main Axis becomes vertical, Cross Axis becomes horizontal).

---

## 2. `flex-direction` *(on Container)*
Sets the direction of the **Main Axis**:

| Value | Direction |
| :--- | :--- |
| **`row`** *(default)* | Horizontal: Left → Right |
| **`row-reverse`** | Horizontal: Right → Left |
| **`column`** | Vertical: Top → Bottom |
| **`column-reverse`** | Vertical: Bottom → Top |

---

## 3. `justify-content` *(on Container — Main Axis)*
Distributes items and extra space along the **Main Axis**:

| Value | Behavior |
| :--- | :--- |
| **`flex-start`** *(default)* | Packs items at the start of the main axis. |
| **`flex-end`** | Packs items at the end of the main axis. |
| **`center`** | Centers items along the main axis. |
| **`space-between`** | First & last items touch edges; equal gaps between items. |
| **`space-around`** | Equal space on both sides of every item (outer edges get half-space). |
| **`space-evenly`** | Exact equal spacing between items and container edges. |

---

## 4. `flex-wrap` *(on Container)*
Controls whether flex items stay squeezed onto one line or wrap onto new lines when the viewport shrinks:

* **`nowrap`** *(default)*: Forces all items onto a single line (shrinks items if needed).
* **`wrap`**: Moves overflowing items onto the next line along the cross axis.
* **`wrap-reverse`**: Wraps items onto new lines in the reverse cross-axis direction.

---

## 5. `align-items` & `align-content` *(on Container — Cross Axis)*

### `align-items` *(aligns items along the cross axis within each line)*
* **`stretch`** *(default)* | **`flex-start`** | **`flex-end`** | **`center`** | **`baseline`** *(aligns text baselines)*.

### `align-content` *(aligns multiple wrapped lines along the cross axis)*
*(Only works when `flex-wrap: wrap` creates **multiple lines** of items.)*
* **`stretch`** *(default)* | **`flex-start`** | **`flex-end`** | **`center`** | **`space-between`** | **`space-around`**.

---

## 6. `align-self` *(on Individual Item)*
Overrides the container's `align-items` for **one specific flex item** along the cross axis:

* **Values:** `flex-start` | `flex-end` | `center` | `baseline` | `stretch`.
* *(Related item property: `order: <whole number>;` reorders individual flex items visually without changing the HTML.)*

---

## 7. Flex Sizing & Shorthand *(on Individual Item)*

* **i. `flex-basis`:** Sets the initial size of a flex item along the **main axis** before remaining space is distributed (e.g., `flex-basis: 100px;`).
* **ii. `flex-grow`:** Unitless ratio determining how much of the remaining free space an item takes (`0` by default — does not grow).
* **iii. `flex-shrink`:** Unitless ratio determining how fast an item shrinks relative to siblings when the container overflows (`1` by default).

### Flex Shorthand Patterns
| Format | Example | Meaning |
| :--- | :--- | :--- |
| **`flex-grow \| flex-shrink \| flex-basis`** | `flex: 2 2 100px;` | Grows at `2`, shrinks at `2`, starts at `100px`. |
| **`flex-grow \| flex-basis`** | `flex: 2 100px;` | Grows at `2`, starts at `100px`. |
| **`flex-grow` (unitless)** | `flex: 2;` | Grows at factor `2` (shares available space proportionally). |
| **`flex-basis`** | `flex: 100px;` | Sets initial main-axis size to `100px`. |


---

# Module 12: CSS Part 6 (CSS Grid, Animations, Media Queries & `z-index`)

## 1. CSS Grid
Setting `display: grid;` on a parent container turns it into a **2D layout system** that controls **both rows and columns simultaneously** (its direct children become **grid items**).

---

## 2. Grid Model (Lines, Cells & Tracks)

```text
   Col Line 1      Col Line 2      Col Line 3      Col Line 4
       |               |               |               |
Row 1 -+---------------+---------------+---------------+-
       |     Cell      |   <-- Column Track -->        |
Row 2 -+---------------+---------------+---------------+-
       |  Row Track    |               |               |
Row 3 -+---------------+---------------+---------------+-
```

* **Grid Lines:** Horizontal and vertical dividing lines numbered starting from `1`.
  * **i. Row Lines:** Horizontal lines separating rows (`1` to `rows + 1`).
  * **ii. Column Lines:** Vertical lines separating columns (`1` to `cols + 1`).
* **Grid Cell:** The smallest single unit formed by the intersection of one row and one column.
* **Grid Track:** The space between two adjacent parallel lines (an entire row or an entire column).

---

## 3. Grid Template (`rows`, `columns`, `auto`, `repeat` & `fr`)
Defines the number of grid lines and the size of each row/column track (creates a `rows × columns` grid):

* **i. `grid-template-rows`:** Sets the height of each row.
* **ii. `grid-template-columns`:** Sets the width of each column.

```css
.container {
  display: grid;
  /* Creates a 2 rows × 3 columns grid */
  grid-template-rows: 100px 100px;
  grid-template-columns: 150px 150px 150px;
}

/* Shorthand (grid-template: rows / columns) */
.container {
  grid-template: 100px 100px / 150px 150px 150px;
}
```

* **Use of `auto`:** Automatically divides remaining space or sizes a track to fit its content (e.g., `grid-template-columns: auto auto auto;` creates 3 equal-width flexible columns).
* **`repeat()` & `fr` (Fraction Unit):** Divides all available container space proportionally without hardcoding pixels.
  * **Syntax:** `grid-template-rows / grid-template-columns: repeat(count, size);`
  ```css
  .container {
    display: grid;
    grid-template-rows: repeat(4, 1fr);    /* 4 equal rows */
    grid-template-columns: repeat(3, 1fr); /* 3 equal columns */
  }
  ```

---

## 4. When to Use Flexbox vs. CSS Grid
| Feature | Flexbox (`display: flex`) | CSS Grid (`display: grid`) |
| :--- | :--- | :--- |
| **Dimensions** | **1D** (either one row **or** one column at a time). | **2D** (rows **and** columns together). |
| **Flow Approach** | Content-first (items push/pull based on their content size). | Layout-first (define the exact grid structure, then place items in slots). |
| **Best Use Cases** | Navbars, button groups, centering a single element, flexible card rows. | Full page layouts (header/sidebar/main/footer), dashboards, photo galleries, 12-column grids. |

---

## 5. Grid Gaps
Adds clean spacing strictly **between** tracks (never on the outer edges of the container):

* **i. `row-gap: 10px;`** — Vertical space between rows.
* **ii. `column-gap: 20px;`** — Horizontal space between columns.
* **Shorthand:** `gap: 10px 20px;` *(row-gap | column-gap)* or `gap: 10px;` *(same for both)*.

---

## 6. `grid-column` & `grid-row` *(on Individual Grid Items)*
Controls **which grid line numbers** an item starts at and ends at (how many tracks it reserves):

```css
.header {
  grid-column-start: 1;
  grid-column-end: 4;
  /* Shorthand: start-line / end-line */
  grid-column: 1 / 4;       /* reserves columns 1, 2, 3 */
  /* Or using span: */
  grid-column: 1 / span 3;  /* starts at line 1 and spans 3 columns */
}

.sidebar {
  grid-row-start: 2;
  grid-row-end: 5;
  /* Shorthand */
  grid-row: 2 / 5;          /* or 2 / span 3 */
}
```

---

## 7. Grid Alignment (`justify`, `align` & `place`)
| Scope | Horizontal Axis | Vertical Axis | Combined Shorthand (`align` \| `justify`) |
| :--- | :--- | :--- | :--- |
| **All items (on Container)** | `justify-items: center;` | `align-items: center;` | `place-items: center;` |
| **One item (on Item)** | `justify-self: end;` | `align-self: start;` | `place-self: start end;` |

*(Common values: `start`, `end`, `center`, `stretch`. Setting `place-items: center;` on a grid container centers every child both horizontally and vertically in one line.)*

---

## 8. CSS Animations (Properties)
Lets an element smoothly transition across multiple custom stages defined in `@keyframes`:

* **i. `animation-name`:** Name of the `@keyframes` rule to apply.
* **ii. `animation-duration`:** Total time for one cycle (e.g., `2s`, `500ms`).
* **iii. `animation-delay`:** Wait time before the animation starts (e.g., `0.5s`).
* **iv. `animation-timing-function`:** Speed curve (`ease`, `linear`, `ease-in`, `ease-out`, `ease-in-out`).
* **v. `animation-iteration-count`:** Number of repetitions (`1`, `3`, or `infinite`).
* **vi. `animation-direction`:** Playback order (`normal`, `reverse`, `alternate`, `alternate-reverse`).

---

## 9. Animation Shorthand & Multi-Property Example

### Shorthand Syntax
```css
/* name | duration | timing-function | delay | iteration-count | direction */
animation: widthAnimate 3s ease-in 0s infinite alternate;
```

### Example: Animating `width` & `color` Together (Without Shorthand)
```css
.box {
  height: 100px;
  width: 100px;
  background-color: pink;
  color: black;

  animation-name: widthAnimate;
  animation-duration: 3s;
  animation-timing-function: ease-in;
  animation-delay: 0s;
  animation-iteration-count: 3;
  animation-direction: alternate;
}

@keyframes widthAnimate {
  from {
    width: 100px;
    background-color: pink;
    color: black;
  }
  to {
    width: 400px;
    background-color: blue;
    color: white;
  }
}
```

---

## 10. `%` Stages in Animations (`0% -> 50% -> 100%`)
Use percentage keyframes instead of `from`/`to` whenever an animation needs **3 or more intermediate states**:

```css
@keyframes colorShift {
  0% {
    background-color: green;
    width: 100px;
  }
  50% {
    background-color: yellow;
    width: 250px;
  }
  100% {
    background-color: blue;
    width: 400px;
  }
}
```

---

## 11. Media Queries (Responsive Design)
Applies specific CSS rules only when the user's screen matches certain conditions (width, height, or device orientation), so one website adapts cleanly across mobile, tablet, and desktop screens.

* **Practical Developer Use:** Rearranging a multi-column desktop grid into a stacked single-column mobile layout, shrinking large headings on small phones, or collapsing a desktop navbar into a mobile menu.

```css
/* Applied when viewport width is 720px or smaller (Mobile/Tablet) */
@media (max-width: 720px) {
  body {
    background-color: lightcoral;
  }
  h1 {
    font-size: 24px;
  }
}

/* Applied for a specific width range */
@media (min-width: 600px) and (max-width: 900px) {
  .card { width: 50%; }
}

/* Orientation: landscape (width > height) or portrait (height > width) */
@media (orientation: landscape) {
  body {
    background-color: lightgreen;
  }
}
```

---

## 12. `z-index`
Decides the **stacking order** (front-to-back layer priority) when two or more elements overlap on the screen.

* **Crucial Rule:** `z-index` **does NOT work** on elements with `position: static` (the default). The element must have `position: relative`, `absolute`, `fixed`, or `sticky`.
* **Positive `z-index` (e.g., `z-index: 1` or `10`):** Pulls the element **forward / toward you** (sits on top of lower-value elements).
* **Negative `z-index` (e.g., `z-index: -1`):** Pushes the element **backward / away from you** (sits behind normal elements).



# Module 14: Bootstrap

## 1. What is Bootstrap?
* A **powerful, feature-packed frontend toolkit** used to build responsive, mobile-first websites quickly from prototype to production.
* Works on top of **Flexbox** under the hood and ships with pre-built CSS classes, responsive layouts, and interactive UI components.
* **Golden Rule:** Never memorize class names—treat Bootstrap as a **docs-first toolkit** and grab live snippets directly from `getbootstrap.com`.
* **Setup (CDN):** Paste Bootstrap's CSS `<link>` inside `<head>` (*above* your custom `style.css` so your styles can override it) and the JS `<script>` bundle right before `</body>` (needed for interactive toggles like mobile navbars and dropdowns).

---

## 2. Layouts vs. Components
* **Layouts** control the page's responsive skeleton, alignment, and spacing (e.g., `.container`, `.container-fluid`, 12-column Grid).
* **Components** are pre-styled, reusable UI elements dropped *inside* those layouts (e.g., `.btn` buttons, `.navbar`, `.card`, forms).

---

## 3. Core Components & the 12-Column Grid System
* **Buttons:** Combine the base `.btn` class with style/size variants (`btn-primary`, `btn-outline-success`, `btn-lg`, `btn-sm`).
* **Navbar:** Use `.navbar` + `.navbar-expand-lg` to get a horizontal desktop bar that automatically collapses into a mobile hamburger toggle below the `lg` breakpoint.
* **12-Column Grid System (Flexbox-powered):**
  * Every `.row` splits available horizontal space into **12 equal tracks**.
  * Assign widths using `.col` (auto-equal) or breakpoint classes (`col-sm-*`, `col-md-*`, `col-lg-*`, `col-xl-*`) so elements stack on phones and sit side-by-side on larger screens:
  ```html
  <div class="container">
    <div class="row">
      <div class="col-md-6 col-xl-4 bg-success">Box 1</div>
      <div class="col-md-6 col-xl-4 bg-warning">Box 2</div>
      <div class="col-md-12 col-xl-4 bg-info">Box 3</div>
    </div>
  </div>
  ```

---

## 4. Forms & Form Components
Bootstrap styles default HTML form inputs cleanly with consistent padding, focus rings, and spacing (`mb-3`):

* **Text / Email / Password Inputs:** Pair `.form-label` with `.form-control`.
* **Dropdowns (`<select>`):** Apply `.form-select`.
* **Checkboxes, Radios & Switches:** Wrap `.form-check-input` + `.form-check-label` inside `.form-check` (add `.form-switch` on the wrapper to turn a checkbox into a toggle switch).
* **Form Grid Layout:** Place form inputs inside `.row` + `.col-md-6` to align fields side-by-side (like Email + Password on one row).

```html
<form class="container">
  <div class="row mb-3">
    <div class="col-md-6">
      <label class="form-label" for="email">Email</label>
      <input type="email" class="form-control" id="email" placeholder="you@example.com" />
    </div>
    <div class="col-md-6">
      <label class="form-label" for="role">Role</label>
      <select class="form-select" id="role">
        <option selected>Student</option>
        <option>Developer</option>
      </select>
    </div>
  </div>

  <div class="form-check form-switch mb-3">
    <input class="form-check-input" type="checkbox" id="agree" />
    <label class="form-check-label" for="agree">Remember me</label>
  </div>

  <button type="submit" class="btn btn-primary">Submit</button>
</form>
```