# Tailwind CSS — Notes

## What is Tailwind CSS?
> *"Rapidly build modern websites without ever leaving your HTML."*

- Tailwind is a **utility-first** CSS framework — its core focus is providing small, composable utility classes (e.g., `flex`, `p-6`, `text-center`, `rounded-md`) directly in your markup.

## `@apply` Directive
Use `@apply` to inline existing utility classes into your own custom CSS class when you want to reuse a repeated bundle of styles:

```css
.btn-primary {
  @apply bg-blue-500 text-white py-2 px-4 rounded-full;
}
```

## Responsive Breakpoints (Mobile-First)
Prefix utility classes with a breakpoint name (e.g., `sm:w-3/5`) to apply styles at that minimum viewport width and above:

| Prefix | Minimum Width | CSS Media Query |
| --- | --- | --- |
| `sm` | `640px` | `@media (min-width: 640px) { ... }` |
| `md` | `768px` | `@media (min-width: 768px) { ... }` |
| `lg` | `1024px` | `@media (min-width: 1024px) { ... }` |
| `xl` | `1280px` | `@media (min-width: 1280px) { ... }` |
| `2xl` | `1536px` | `@media (min-width: 1536px) { ... }` |

*(Note: In Tailwind v4, these match the default `40rem`, `48rem`, `64rem`, `80rem`, and `96rem` thresholds when base font size is 16px.)*