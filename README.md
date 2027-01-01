# 🚀 Web Dev Sprint — Full-Stack Journey

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" alt="Bootstrap" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <br />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white" alt="Redux Toolkit" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
</p>

A structured log of mini-projects, full-stack apps, experiments, and revision notes from my web development journey under **Apna College's Delta (Full Stack Web Development) / Sigma 9.0** curriculum—built alongside my B.Tech in Computer Science & Engineering at **NIT Raipur (2025–2029)**.

🔗 **Live Showcase:** [sagarika-dev-sys.github.io/web-dev-sprint](https://sagarika-dev-sys.github.io/web-dev-sprint/) &nbsp;|&nbsp; 🌐 **Portfolio:** [sagarika-dev-sys.github.io](https://sagarika-dev-sys.github.io/) &nbsp;|&nbsp; 💻 **GitHub:** [@sagarika-dev-sys](https://github.com/sagarika-dev-sys)

---

## 🗺️ The Journey So Far

| Stage | Focus | What I Learned & Built | Status |
| :--- | :--- | :--- | :---: |
| **01. Foundations** | HTML, CSS & Core JavaScript | Semantic layouts, styling, DOM manipulation, events, and logic through the **Simon Says** browser game | ✅ |
| **02. Async JS & APIs** | HTTP, JSON, Fetch / Axios & Hoppscotch | Query strings, headers, parsing API responses, and testing endpoints (e.g., Dad Joke & Universities APIs) | ✅ |
| **03. Node & Express** | npm, ES Modules, Routing & Middleware | `package.json` configs, Express servers, EJS templating, request parsing, and custom middleware | ✅ |
| **04. Databases & CRUD** | MySQL (`mysql2`) & MongoDB (`mongoose`) | Parameterized SQL queries, RESTful routes with `method-override`, `PATCH`/`DELETE` flows, and MongoDB Atlas integration | ✅ |
| **05. Full-Stack Apps** | MVC Patterns & Validation | Built **WanderLust** with Joi validation, reusable EJS layouts, responsive Bootstrap cards, and deployment prep | ✅ |
| **06. React & Modern UI** | Vite, Hooks, Material UI & APIs | Component architecture, props, `useState`, closures, controlled forms, Formik, `useEffect`, and the **Weather App** | ✅ |
| **07. Styling & State** | Tailwind CSS v4 & Redux Toolkit | Utility-first workflows with `@tailwindcss/cli`, responsive breakpoints, and centralized state with `@reduxjs/toolkit` | 🚧 |

---

## ✨ Featured Projects

### 1. WanderLust (`WANDERLUST-MAJORPROJECT/`)
Full-stack property listing web application built while putting Express, EJS, and MongoDB together into one cohesive app.
- **Stack:** Node.js, Express.js, EJS, MongoDB Atlas, Joi, Bootstrap, Font Awesome
- **Highlights:** RESTful CRUD flows (`new`, `edit`, `show`, listing index), sticky navigation, responsive card grids, server-side validation with Joi, and dedicated project notes.
- **Docs:** [WanderLust Notes](./WANDERLUST-MAJORPROJECT/NOTES.md)

### 2. Weather App (`REACT-PROJ/`)
A dynamic React weather interface pulling live data based on user search queries.
- **Stack:** React, Vite, Material UI, OpenWeatherMap API
- **Highlights:** Controlled search inputs, asynchronous API calls, and conditional rendering that adapts UI details to live weather metrics.

### 3. User Directory CRUD App (`delta_app`)
Server-rendered database application exploring relational SQL operations in Express.
- **Stack:** Node.js, Express.js, EJS, MySQL (`mysql2`), `method-override`
- **Highlights:** Safe parameterized queries, full `GET` / `POST` / `PATCH` / `DELETE` routes, form-driven updates, and password-verified deletion flow.

### 4. Simon Says Game
Interactive memory game built with core browser JavaScript to lock in DOM events, state tracking, and visual feedback without frameworks.
- **Stack:** HTML, CSS, JavaScript

---

## 📚 Notes & Revision Index

Topic-wise Markdown notes kept right beside the code for quick revision:

### Full-Stack & Project Notes
- [WanderLust — Architecture & Setup Notes](./WANDERLUST-MAJORPROJECT/NOTES.md)

### React Notes (`REACT/basic-react-app/`)
- [React Complete Notes — Basics, JSX, Props, Events, Hooks & `useEffect`](./REACT/basic-react-app/NOTES.md)- [01 — React Basics & JSX](./REACT-PROJ/notes/01-react-basics-and-jsx.md) *(React intro, JSX rules, Vite vs CRA, folder structure, components, import/export)*
- [02 — Props & Events](./REACT-PROJ/notes/02-props-and-events.md) *(Passing values, arrays, objects, functions as props, event handling & `event.preventDefault()`)*
- [03 — State, Hooks & Closures](./REACT-PROJ/notes/03-state-hooks-and-closures.md) *(`useState`, how re-renders work, JS closures, updater callbacks)*
- [04 — Forms, Formik & `useEffect`](./REACT-PROJ/notes/04-forms-and-useeffect.md) *(Controlled components, multi-input handlers, Formik validation, side effects & API calls)*

### Styling Notes
- [Tailwind CSS Basics & Breakpoints](./TAILWIND-BASICS/NOTES.md) *(Utility-first workflow, `@apply`, responsive breakpoints)*

---

## 📂 Repository Highlights

```text
web-dev-sprint/
├── WANDERLUST-MAJORPROJECT/   # Full-stack listings app + NOTES.md
├── MONGO_EXPRESS/             # Express + MongoDB / Mongoose practice
├── middlewares/               # Custom Express middleware exercises
├── REACT-PROJ/                # React + Vite practice apps & topic-wise notes/
├── TAILWIND-BASICS/           # Tailwind CSS v4 CLI setup (src/input.css -> output.css) + NOTES.md
└── README.md                  # You are here
```

*(Earlier HTML/CSS/JS, API practice, Simon Says, and SQL CRUD modules live alongside these core folders.)*

---

## 🛠️ Running Modules Locally

1. **Clone the repository**
   ```bash
   git clone [https://github.com/sagarika-dev-sys/web-dev-sprint.git](https://github.com/sagarika-dev-sys/web-dev-sprint.git)
   cd web-dev-sprint
   ```

2. **Navigate into any project folder & install packages**
   ```bash
   cd <project-folder>
   npm install
   ```

3. **Start the app**
   - **React / Vite apps:** `npm run dev`
   - **Express / Node backends:** `node app.js` or `node index.js` (check the folder's `package.json` for the entry file)
   - **Tailwind CSS v4 CLI:** watch `src/input.css` into `src/output.css` using `@tailwindcss/cli`

> **Note on Secrets:** Any project using MongoDB Atlas, MySQL credentials, or API keys (like OpenWeatherMap) reads values from a local `.env` file, which stays gitignored.

---

## 🔭 What's Next
- Deepening **Redux Toolkit** (`@reduxjs/toolkit` + `react-redux`) for scalable React state management
- Building cleaner responsive UIs with **Tailwind CSS v4**
- Shipping larger end-to-end full-stack projects with authentication, deployment polish, and clean documentation

---

<p align="center">
  Built with curiosity, debugging sessions, and steady commits by <a href="https://github.com/sagarika-dev-sys"><b>Sagarika Sahoo</b></a>.
</p>