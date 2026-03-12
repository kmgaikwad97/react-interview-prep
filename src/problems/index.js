// 🗂️ PROBLEM REGISTRY
// To add a new problem:
// 1. Create a new file in /src/problems/ (e.g., 04-MyProblem.jsx)
// 2. Export a `meta` object with: id, title, description, tags[], difficulty
// 3. Export a default React component
// 4. Import and add it to the `problems` array below

import Counter, { meta as counterMeta } from "./01-Counter";
import FileExplorerBasic, { meta as fileBasicMeta } from "./02-FileExplorerBasic";
import FileExplorerCRUD, { meta as fileCRUDMeta } from "./03-FileExplorerCRUD";

// ✅ Add new problems here ↓
export const problems = [
  { meta: counterMeta, Component: Counter },
  { meta: fileBasicMeta, Component: FileExplorerBasic },
  { meta: fileCRUDMeta, Component: FileExplorerCRUD },
];
