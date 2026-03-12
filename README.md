# ⚛️ React Interview Prep

A personal collection of React interview problems — built to run, tweak, and learn from.

## 🚀 Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 📁 Project Structure

```
react-interview-prep/
├── src/
│   ├── problems/
│   │   ├── index.js           ← Problem registry (add new problems here)
│   │   ├── 01-Counter.jsx
│   │   ├── 02-FileExplorerBasic.jsx
│   │   ├── 03-FileExplorerCRUD.jsx
│   │   └── 04-YourProblem.jsx ← Add yours like this
│   ├── App.jsx                ← Main layout & sidebar
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

## ➕ Adding a New Problem

### Step 1 — Create the file

Name it `NN-ProblemName.jsx` (e.g., `04-InfiniteScroll.jsx`) inside `src/problems/`.

### Step 2 — Add the `meta` export

```jsx
export const meta = {
  id: "unique-id",           // kebab-case unique ID
  title: "Problem Title",
  description: "What this problem demonstrates.",
  tags: ["useState", "useEffect"],   // concepts used
  difficulty: "easy",        // "easy" | "medium" | "hard"
};
```

### Step 3 — Export your component

```jsx
export default function MyProblem() {
  // your solution
  return <div>...</div>;
}
```

### Step 4 — Register it in `src/problems/index.js`

```js
import MyProblem, { meta as myMeta } from "./04-MyProblem";

export const problems = [
  // ...existing
  { meta: myMeta, Component: MyProblem },
];
```

That's it! The sidebar and preview update automatically.

---

## 🗂️ Problems

| # | Title | Difficulty | Concepts |
|---|-------|------------|----------|
| 01 | Bouncing Counter | Easy | useState, conditional logic |
| 02 | File Explorer — Basic | Medium | recursion, useState, tree |
| 03 | File Explorer — CRUD | Hard | recursion, useState, tree, CRUD |

---

## 💡 Tips

- Each problem is a **self-contained component** — edit freely
- Use the live preview in the browser to test your changes
- Click tags in the sidebar to filter by concept
- Great problems to practice: drag & drop, infinite scroll, debounce search, useReducer todo, custom hooks

---

## 🔖 Useful Resources

- [React Docs](https://react.dev)
- [useHooks](https://usehooks.com)
- [React Interview Questions](https://github.com/sudheerj/reactjs-interview-questions)
