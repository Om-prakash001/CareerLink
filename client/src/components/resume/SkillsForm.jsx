import React from "react";
import Section from "./SectionResume";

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
  row: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginBottom: "0.75rem",
  },
  input: {
    flex: 1,
    fontSize: 13,
    color: "#bbb",
    background: "#161616",
    border: "1px solid #1e1e1e",
    borderRadius: 8,
    padding: "9px 12px",
    outline: "none",
    fontFamily: "inherit",
    boxSizing: "border-box",
  },
  removeBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 30,
    height: 30,
    fontSize: 13,
    color: "#771313",
    background: "transparent",
    border: "1px solid #2a1a1a",
    borderRadius: 7,
    cursor: "pointer",
    flexShrink: 0,
    fontFamily: "inherit",
  },
};

export default function SkillsForm({ resume, setResume }) {
  const update = (i, value) => {
    const updated = [...resume.skills];
    updated[i] = value;
    setResume(prev => ({ ...prev, skills: updated }));
  };

  const add = () => {
    setResume(prev => ({ ...prev, skills: [...prev.skills, ""] }));
  };

  const remove = (i) => {
    const filtered = resume.skills.filter((_, idx) => idx !== i);
    setResume(prev => ({ ...prev, skills: filtered.length ? filtered : [""] }));
  };

  return (
    <div style={s.section}>
      <div style={s.header}>
        <span style={s.title}>Skills</span>
        <button style={s.addBtn} onClick={add}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add
        </button>
      </div>

      {resume.skills.map((skill, i) => (
        <div key={i} style={{ ...s.row, marginBottom: i === resume.skills.length - 1 ? 0 : "0.75rem" }}>
          <input
            style={s.input}
            type="text"
            placeholder="e.g. React, TypeScript..."
            value={skill}
            onChange={(e) => update(i, e.target.value)}
          />
          <button style={s.removeBtn} onClick={() => remove(i)}>✕</button>
        </div>
      ))}
    </div>
  );
}