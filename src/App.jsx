import React, { useState, useMemo } from "react";
import { problems } from "./problems/index";

const DIFFICULTY_COLOR = {
  easy: { bg: "#1a3a2a", border: "#2ea043", text: "#3fb950" },
  medium: { bg: "#3a2a00", border: "#9e6a03", text: "#d29922" },
  hard: { bg: "#3a1a1a", border: "#8b1a1a", text: "#f78166" },
};

function Badge({ label, color }) {
  return (
    <span style={{
      padding: "2px 8px",
      borderRadius: "20px",
      fontSize: "11px",
      fontWeight: 600,
      background: color?.bg || "#21262d",
      border: `1px solid ${color?.border || "#30363d"}`,
      color: color?.text || "#8b949e",
      letterSpacing: "0.3px",
    }}>
      {label}
    </span>
  );
}

function Tag({ label }) {
  return (
    <span style={{
      padding: "1px 7px",
      borderRadius: "4px",
      fontSize: "11px",
      background: "#1f3a5f",
      border: "1px solid #1f6feb33",
      color: "#58a6ff",
    }}>
      {label}
    </span>
  );
}

export default function App() {
  const [selected, setSelected] = useState(problems[0].meta.id);
  const [search, setSearch] = useState("");
  const [filterTag, setFilterTag] = useState(null);
  const [filterDiff, setFilterDiff] = useState(null);

  const allTags = useMemo(() => {
    const set = new Set();
    problems.forEach(p => p.meta.tags.forEach(t => set.add(t)));
    return [...set];
  }, []);

  const filtered = useMemo(() => {
    return problems.filter(p => {
      const matchSearch = p.meta.title.toLowerCase().includes(search.toLowerCase()) ||
        p.meta.description.toLowerCase().includes(search.toLowerCase());
      const matchTag = filterTag ? p.meta.tags.includes(filterTag) : true;
      const matchDiff = filterDiff ? p.meta.difficulty === filterDiff : true;
      return matchSearch && matchTag && matchDiff;
    });
  }, [search, filterTag, filterDiff]);

  const active = problems.find(p => p.meta.id === selected);

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* SIDEBAR */}
      <aside style={{
        width: "300px",
        minWidth: "300px",
        background: "#161b22",
        borderRight: "1px solid #30363d",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}>
        {/* Logo */}
        <div style={{
          padding: "20px 20px 16px",
          borderBottom: "1px solid #30363d",
        }}>
          <div style={{ fontSize: "18px", fontWeight: 800, color: "#e6edf3", fontFamily: "Syne, sans-serif" }}>
            ⚛️ React Prep
          </div>
          <div style={{ fontSize: "12px", color: "#8b949e", marginTop: "4px" }}>
            {problems.length} problems · Interview practice
          </div>
        </div>

        {/* Search */}
        <div style={{ padding: "12px 16px 8px" }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search problems..."
            style={{
              width: "100%",
              padding: "7px 12px",
              background: "#0d1117",
              border: "1px solid #30363d",
              borderRadius: "6px",
              color: "#e6edf3",
              fontSize: "13px",
              fontFamily: "Syne, sans-serif",
              outline: "none",
            }}
          />
        </div>

        {/* Filter chips */}
        <div style={{ padding: "0 16px 10px", display: "flex", flexWrap: "wrap", gap: "5px" }}>
          {["easy", "medium", "hard"].map(d => (
            <button
              key={d}
              onClick={() => setFilterDiff(filterDiff === d ? null : d)}
              style={{
                padding: "2px 10px",
                borderRadius: "20px",
                fontSize: "11px",
                fontWeight: 600,
                cursor: "pointer",
                background: filterDiff === d ? DIFFICULTY_COLOR[d].bg : "transparent",
                border: `1px solid ${filterDiff === d ? DIFFICULTY_COLOR[d].border : "#30363d"}`,
                color: filterDiff === d ? DIFFICULTY_COLOR[d].text : "#8b949e",
                transition: "all 0.15s",
              }}
            >
              {d}
            </button>
          ))}
          {filterTag && (
            <button
              onClick={() => setFilterTag(null)}
              style={{
                padding: "2px 10px",
                borderRadius: "20px",
                fontSize: "11px",
                cursor: "pointer",
                background: "#1f3a5f",
                border: "1px solid #1f6feb",
                color: "#58a6ff",
              }}
            >
              #{filterTag} ✕
            </button>
          )}
        </div>

        {/* Problem list */}
        <div style={{ flex: 1, overflowY: "auto", padding: "4px 8px 16px" }}>
          {filtered.length === 0 ? (
            <div style={{ padding: "20px", color: "#484f58", fontSize: "13px", textAlign: "center" }}>
              No problems found
            </div>
          ) : (
            filtered.map((p, i) => {
              const isActive = p.meta.id === selected;
              return (
                <div
                  key={p.meta.id}
                  onClick={() => setSelected(p.meta.id)}
                  style={{
                    padding: "10px 12px",
                    marginBottom: "2px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    background: isActive ? "#1c2128" : "transparent",
                    border: `1px solid ${isActive ? "#30363d" : "transparent"}`,
                    transition: "all 0.1s",
                  }}
                  onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = "#21262d"; }}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "5px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontSize: "11px", color: "#484f58", fontFamily: "JetBrains Mono, monospace" }}>
                        {String(problems.indexOf(p) + 1).padStart(2, "0")}
                      </span>
                      <span style={{
                        fontSize: "13px",
                        fontWeight: isActive ? 600 : 400,
                        color: isActive ? "#e6edf3" : "#c9d1d9",
                      }}>
                        {p.meta.title}
                      </span>
                    </div>
                    <Badge label={p.meta.difficulty} color={DIFFICULTY_COLOR[p.meta.difficulty]} />
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", paddingLeft: "24px" }}>
                    {p.meta.tags.map(t => (
                      <span
                        key={t}
                        onClick={e => { e.stopPropagation(); setFilterTag(filterTag === t ? null : t); }}
                        style={{
                          padding: "1px 6px",
                          borderRadius: "3px",
                          fontSize: "10px",
                          background: "#1f3a5f44",
                          color: "#58a6ff99",
                          cursor: "pointer",
                        }}
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </aside>

      {/* MAIN CONTENT */}
      {active && (
        <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Header */}
          <div style={{
            padding: "20px 32px",
            borderBottom: "1px solid #30363d",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: "16px",
          }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                <span style={{ fontSize: "12px", color: "#484f58", fontFamily: "JetBrains Mono, monospace" }}>
                  #{String(problems.findIndex(p => p.meta.id === active.meta.id) + 1).padStart(2, "0")}
                </span>
                <h1 style={{ fontSize: "20px", fontWeight: 800, color: "#e6edf3" }}>
                  {active.meta.title}
                </h1>
                <Badge label={active.meta.difficulty} color={DIFFICULTY_COLOR[active.meta.difficulty]} />
              </div>
              <p style={{ color: "#8b949e", fontSize: "13px", marginBottom: "10px" }}>
                {active.meta.description}
              </p>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {active.meta.tags.map(t => <Tag key={t} label={`#${t}`} />)}
              </div>
            </div>
          </div>

          {/* Split: Preview + Source code hint */}
          <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
            {/* Live Preview */}
            <div style={{
              flex: 1,
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              overflow: "auto",
            }}>
              <div style={{
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: "#484f58",
                marginBottom: "16px",
              }}>
                Live Preview
              </div>
              <div className="preview-sandbox">
                <active.Component />
              </div>
            </div>

            {/* Info Panel */}
            <div style={{
              width: "240px",
              borderLeft: "1px solid #30363d",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              overflowY: "auto",
            }}>
              <div>
                <div style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#484f58", marginBottom: "10px" }}>
                  Source File
                </div>
                <div style={{
                  padding: "8px 10px",
                  background: "#0d1117",
                  borderRadius: "6px",
                  border: "1px solid #30363d",
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: "11px",
                  color: "#8b949e",
                }}>
                  src/problems/<br />
                  <span style={{ color: "#58a6ff" }}>
                    {String(problems.findIndex(p => p.meta.id === active.meta.id) + 1).padStart(2, "0")}-{active.meta.title.replace(/\s+/g, "").replace(/[^a-zA-Z0-9-]/g, "")}.jsx
                  </span>
                </div>
              </div>

              <div>
                <div style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "1px", color: "#484f58", marginBottom: "10px" }}>
                  Concepts
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  {active.meta.tags.map(t => (
                    <div key={t} style={{
                      padding: "5px 10px",
                      background: "#0d1117",
                      borderRadius: "4px",
                      border: "1px solid #1f6feb33",
                      fontSize: "12px",
                      color: "#58a6ff",
                      fontFamily: "JetBrains Mono, monospace",
                    }}>
                      {t}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{
                padding: "12px",
                background: "#1a3a2a",
                border: "1px solid #2ea04333",
                borderRadius: "6px",
                fontSize: "12px",
                color: "#3fb950",
                lineHeight: 1.5,
              }}>
                💡 Open the source file to edit and experiment with this component.
              </div>

              <div style={{
                padding: "12px",
                background: "#0d1117",
                border: "1px solid #30363d",
                borderRadius: "6px",
              }}>
                <div style={{ fontSize: "11px", color: "#484f58", marginBottom: "6px" }}>Progress</div>
                <div style={{ fontSize: "12px", color: "#8b949e" }}>
                  {problems.findIndex(p => p.meta.id === active.meta.id) + 1} / {problems.length} problems
                </div>
                <div style={{
                  marginTop: "8px",
                  height: "4px",
                  background: "#21262d",
                  borderRadius: "2px",
                  overflow: "hidden",
                }}>
                  <div style={{
                    height: "100%",
                    width: `${((problems.findIndex(p => p.meta.id === active.meta.id) + 1) / problems.length) * 100}%`,
                    background: "linear-gradient(90deg, #58a6ff, #3fb950)",
                    borderRadius: "2px",
                    transition: "width 0.3s ease",
                  }} />
                </div>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
