import React from "react";
import Section from "./SectionResume";

const fieldMeta = [
  { key: "name", label: "Name",        placeholder: "Project name"          },
  { key: "desc", label: "Description", placeholder: "What it does"          },
  { key: "tech", label: "Tech",        placeholder: "React, Node, etc."     },
  { key: "link", label: "Link",        placeholder: "https://github.com/..."  },
];

const s = {
  section: {
    background: "#030712",
    border: "1px solid #222",
    borderRadius: 16,
    padding: "1.75rem",
    maxWidth: 600,
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "1.5rem",
  },
  title: {
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "#7C86FF",
  },
  addBtn: {
    display: "flex",
    alignItems: "center",
    gap: 5,
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#ebdcdc",
    background: "#161616",
    border: "1px solid #437142",
    borderRadius: 8,
    padding: "6px 12px",
    cursor: "pointer",
    fontFamily: "inherit",
  },
  card: {
    background: "#111",
    border: "1px solid #1e1e1e",
    borderRadius: 12,
    padding: "1.25rem",
  },
  label: {
    display: "block",
    fontSize: 10,
    fontWeight: 500,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#e8dfdf",
    marginBottom: 5,
  },
  input: {
    width: "100%",
    fontSize: 13,
    color: "#bbb",
    background: "#161616",
    border: "1px solid #1e1e1e",
    borderRadius: 8,
    padding: "9px 12px",
    outline: "none",
    marginBottom: "0.85rem",
    fontFamily: "inherit",
    boxSizing: "border-box",
  },
  footer: {
    display: "flex",
    justifyContent: "flex-end",
    borderTop: "1px solid #181818",
    paddingTop: "0.85rem",
    marginTop: "0.25rem",
  },
  removeBtn: {
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#ddc9c9",
    background: "transparent",
    border: "1px solid #771313",
    borderRadius: 7,
    padding: "5px 12px",
    cursor: "pointer",
    fontFamily: "inherit",
  },
};

export default function ProjectsForm({ resume, setResume }) {
  const update = (i, field, value) => {
    const updated = [...resume.projects];
    updated[i][field] = value;
    setResume(prev => ({ ...prev, projects: updated }));
  };

  const add = () => {
    setResume(prev => ({
      ...prev,
      projects: [...prev.projects, { name: "", desc: "", tech: "", link: "" }],
    }));
  };

  const remove = (i) => {
    const filtered = resume.projects.filter((_, idx) => idx !== i);
    setResume(prev => ({
      ...prev,
      projects: filtered.length ? filtered : [{ name: "", desc: "", tech: "", link: "" }],
    }));
  };

  return (
    <div style={s.section}>
      <div style={s.header}>
        <span style={s.title}>Projects</span>
        <button style={s.addBtn} onClick={add}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add
        </button>
      </div>

      {resume.projects.map((p, i) => (
        <div key={i} style={{ ...s.card, marginBottom: i === resume.projects.length - 1 ? 0 : "1rem" }}>
          {fieldMeta.map(({ key, label, placeholder }) => (
            <div key={key}>
              <label style={s.label}>{label}</label>
              <input
                style={s.input}
                type="text"
                placeholder={placeholder}
                value={p[key]}
                onChange={(e) => update(i, key, e.target.value)}
              />
            </div>
          ))}
          <div style={s.footer}>
            <button style={s.removeBtn} onClick={() => remove(i)}>Remove</button>
          </div>
        </div>
      ))}
    </div>
  );
}