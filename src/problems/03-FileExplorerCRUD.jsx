import React, { useState } from "react";

export const meta = {
  id: "file-explorer-crud",
  title: "File Explorer — CRUD",
  description: "File explorer with create, rename, delete for files and folders. Toggle open/close.",
  tags: ["recursion", "useState", "tree", "CRUD", "mutation"],
  difficulty: "hard",
};

const initialData = {
  name: "mern-app",
  type: "folder",
  children: [],
  isOpen: true,
};

export default function FileExplorerCRUD() {
  const [data, setData] = useState(initialData);

  const addItem = (node, type) => {
    const name = prompt(`Enter ${type} name`);
    if (!name) return;
    node.children.push({
      name,
      type,
      isOpen: type === "folder" ? true : undefined,
      children: type === "folder" ? [] : undefined,
    });
    setData({ ...data });
  };

  const deleteItem = (parentNode, index) => {
    parentNode.children.splice(index, 1);
    setData({ ...data });
  };

  const updateItem = (node) => {
    const newName = prompt("Enter new name", node.name);
    if (!newName) return;
    node.name = newName;
    setData({ ...data });
  };

  const toggleFolder = (node) => {
    node.isOpen = !node.isOpen;
    setData({ ...data });
  };

  const btnStyle = {
    padding: "2px 8px",
    fontSize: "11px",
    background: "#21262d",
    border: "1px solid #30363d",
    color: "#8b949e",
    borderRadius: "4px",
    cursor: "pointer",
    fontFamily: "inherit",
  };

  const renderTree = (node, parent = null, index = null, level = 0) => (
    <div key={index}>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "4px",
        paddingLeft: `${level * 16 + 8}px`,
        padding: `3px 8px 3px ${level * 16 + 8}px`,
        fontSize: "13px",
      }}>
        {node.type === "folder" ? (
          <span
            style={{ cursor: "pointer" }}
            onClick={() => toggleFolder(node)}
          >
            {node.isOpen ? "📂" : "📁"}
          </span>
        ) : (
          <span>📄</span>
        )}
        <span style={{ flex: 1, color: "#e6edf3" }}>{node.name}</span>
        {node.type === "folder" && (
          <>
            <button style={btnStyle} onClick={() => addItem(node, "folder")}>+Dir</button>
            <button style={btnStyle} onClick={() => addItem(node, "file")}>+File</button>
          </>
        )}
        <button style={btnStyle} onClick={() => updateItem(node)}>Rename</button>
        {parent && (
          <button
            style={{ ...btnStyle, color: "#f78166", borderColor: "#f78166" }}
            onClick={() => deleteItem(parent, index)}
          >
            Del
          </button>
        )}
      </div>
      {node.isOpen &&
        node.children?.map((child, i) => renderTree(child, node, i, level + 1))}
    </div>
  );

  return (
    <div style={{
      background: "#161b22",
      border: "1px solid #30363d",
      borderRadius: "8px",
      width: "380px",
      overflow: "hidden",
      fontFamily: "JetBrains Mono, monospace",
    }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 14px",
        borderBottom: "1px solid #30363d",
      }}>
        <span style={{ fontSize: "13px", fontWeight: 600, color: "#e6edf3" }}>
          {data.name}
        </span>
        <div style={{ display: "flex", gap: "6px" }}>
          <button style={{
            padding: "3px 10px",
            fontSize: "11px",
            background: "#1f3a5f",
            border: "1px solid #1f6feb",
            color: "#58a6ff",
            borderRadius: "4px",
            cursor: "pointer",
          }} onClick={() => addItem(data, "folder")}>+Folder</button>
          <button style={{
            padding: "3px 10px",
            fontSize: "11px",
            background: "#1f3a5f",
            border: "1px solid #1f6feb",
            color: "#58a6ff",
            borderRadius: "4px",
            cursor: "pointer",
          }} onClick={() => addItem(data, "file")}>+File</button>
        </div>
      </div>
      <div style={{ padding: "4px 0", minHeight: "80px" }}>
        {data.children.length === 0 ? (
          <div style={{ padding: "20px", color: "#484f58", fontSize: "12px", textAlign: "center" }}>
            No files yet. Add a folder or file above.
          </div>
        ) : (
          data.children.map((child, i) => renderTree(child, data, i, 0))
        )}
      </div>
    </div>
  );
}
