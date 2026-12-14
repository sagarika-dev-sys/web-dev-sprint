---

# Module 13: CSS Mini Project (Design Principles, Fonts, Icons & Sidebar Toggle)

## 1. Color Theory (Visual Hierarchy)
* **Color Wheel Basics:** Built from **Primary** (Red, Yellow, Blue), **Secondary**, and **Tertiary** colors, split into **Warm** (energetic, attention-grabbing) and **Cool** (calm, professional) tones.
* **Common Palette Schemes:**
  * **Monochromatic:** Different shades/tints of a single hue (clean, minimal).
  * **Analogous:** Colors sitting next to each other on the wheel (harmonious, easy on the eyes).
  * **Complementary:** Colors directly opposite each other (high contrast — great for primary CTA buttons).
* **Practical Rule (60-30-10):** 60% neutral background, 30% secondary surface/cards, 10% accent color for buttons and highlights. *(Tools: Coolors, Canva Color Wheel.)*

---

## 2. Typography
The style and readability of text across a page:

| Font Family | Characteristics | Best Used For |
| :--- | :--- | :--- |
| **Serif** *(Georgia, Times New Roman)* | Small decorative strokes at letter edges; classic/formal feel. | Editorial blogs, newspapers, luxury brands. |
| **Sans-Serif** *(Poppins, Inter, Roboto)* | Clean, sharp edges without strokes; high screen readability. | Modern web apps, dashboards, UI navigation. |
| **Monospace** *(Fira Code, Courier New)* | Every character occupies the exact same width. | Code blocks, terminal output, tabular numbers. |

---

## 3. Google Fonts
Loads custom web fonts so text looks identical on every user's device:

1. Pick a font on `fonts.google.com` (e.g., **Poppins**).
2. Paste the `<link>` tags inside `<head>` **above** your `style.css` link.
3. Apply it in CSS with a fallback family:
```css
body {
  font-family: "Poppins", sans-serif;
}
```

---

## 4. Icons (Font Awesome & Google Icons)
Vector icons scale sharply at any size and can be styled like text (`color`, `font-size`, `:hover`):

* **Font Awesome (via CDNJS):**
  1. Grab the `font-awesome` `<link rel="stylesheet" href="...">` tag from `cdnjs.com` and paste it inside `<head>`.
  2. Copy any free icon tag from `fontawesome.com` into your HTML:
  ```html
  <i class="fa-solid fa-bars"></i>
  <i class="fa-solid fa-xmark"></i>
  ```
* **Google Icons (Material Symbols):**
  Link the Material Symbols stylesheet in `<head>`, then insert icons by name:
  ```html
  <span class="material-symbols-outlined">settings</span>
  ```

---

## 5. CSS-Only Collapsible Sidebar (The Checkbox Hack)
Toggles a slide-out sidebar **with zero JavaScript** by linking two icon labels to one hidden checkbox and targeting the sidebar with the **general sibling combinator (`~`)**:

```html
<input type="checkbox" id="check" />

<div class="btn_one">
  <label for="check"><i class="fa-solid fa-bars"></i></label>
</div>

<div class="sidebar_menu">
  <div class="btn_two">
    <label for="check"><i class="fa-solid fa-xmark"></i></label>
  </div>
  <!-- Menu links & social icons -->
</div>
```

```css
/* 1. Hide the actual checkbox */
#check {
  display: none;
}

/* 2. Park the sidebar off-screen to the left */
.sidebar_menu {
  position: fixed;
  left: -300px;
  height: 100vh;
  width: 300px;
  background-color: rgba(255, 255, 255, 0.1);
  box-shadow: 0 0 6px rgba(255, 255, 255, 0.5);
  transition: all 0.3s linear;
}

/* 3. Slide in smoothly when checked, and hide the hamburger button */
#check:checked ~ .sidebar_menu {
  left: 0;
}

#check:checked ~ .btn_one i {
  opacity: 0;
}
```
* **Key Takeaway:** Because `<label for="check">` toggles `#check` on click, `~` lets a checked state on `#check` control any sibling element that comes *after* it in the HTML—great for pure-CSS drawers, accordions, and dark-mode switches.