import React, { useState } from "react";

export const meta = {
  id: "file-explorer-basic",
  title: "File Explorer — Basic",
  description: "Recursive tree view with expand/collapse. Like a VS Code file panel.",
  tags: ["recursion", "useState", "tree"],
  difficulty: "medium",
};

const initialData = {
  name: "root",
  isFolder: true,
  children: [
    {
      name: "public",
      isFolder: true,
      children: [
        { name: "index.html", isFolder: false },
        { name: "favicon.ico", isFolder: false },
      ],
    },
    {
      name: "src",
      isFolder: true,
      children: [
        { name: "App.js", isFolder: false },
        { name: "index.js", isFolder: false },
      ],
    },
  ],
};

function TreeNode({ node, level }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div
        style={{
          paddingLeft: level * 20,
          padding: `4px 8px 4px ${level * 20 + 8}px`,
          cursor: node.isFolder ? "pointer" : "default",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          borderRadius: "4px",
          fontSize: "13px",
          color: "#e6edf3",
        }}
        onMouseEnter={e => e.currentTarget.style.background = "#21262d"}
        onMouseLeave={e => e.currentTarget.style.background = "transparent"}
        onClick={() => node.isFolder && setOpen(!open)}
      >
        <span>{node.isFolder ? (open ? "📂" : "📁") : "📄"}</span>
        <span>{node.name}</span>
      </div>
      {open &&
        node.children?.map((child, index) => (
          <TreeNode key={index} node={child} level={level + 1} />
        ))}
    </div>
  );
}

export default function FileExplorerBasic() {
  return (
    <div style={{
      background: "#161b22",
      border: "1px solid #30363d",
      borderRadius: "8px",
      width: "260px",
      overflow: "hidden",
      fontFamily: "JetBrains Mono, monospace",
    }}>
      <div style={{
        padding: "10px 14px",
        borderBottom: "1px solid #30363d",
        fontSize: "11px",
        textTransform: "uppercase",
        letterSpacing: "1px",
        color: "#8b949e",
      }}>
        Explorer
      </div>
      <div style={{ padding: "4px 0" }}>
        <TreeNode node={initialData} level={0} />
      </div>
    </div>
  );
}
