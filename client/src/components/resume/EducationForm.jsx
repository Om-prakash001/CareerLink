import React from "react";

const fieldMeta = [
  { key: "school", label: "School", placeholder: "University name" },
  { key: "degree", label: "Degree", placeholder: "e.g. B-Tech. Computer Science" },
  { key: "dates",  label: "Dates",  placeholder: "2022 — 2026" },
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
  },
  card: {
    background: "#111",
    border: "1px solid #1e1e1e",
    borderRadius: 12,
    padding: "1.25rem",
    marginBottom: "1rem",
  },
  label: {
    display: "block",
    fontSize: 10,
    fontWeight: 500,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#f3f3f3",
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
  },
};

export default function EducationForm({ resume, setResume }) {
  const update = (i, field, value) => {
    const updated = [...resume.education];
    updated[i][field] = value;
    setResume(prev => ({ ...prev, education: updated }));
  };

  const add = () => {
    setResume(prev => ({
      ...prev,
      education: [...prev.education, { school: "", degree: "", dates: "" }],
    }));
  };

  const remove = (i) => {
    const filtered = resume.education.filter((_, idx) => idx !== i);
    setResume(prev => ({
      ...prev,
      education: filtered.length ? filtered : [{ school: "", degree: "", dates: "" }],
    }));
  };

  return (
    <div style={s.section}>
      {/* Header */}
      <div style={s.header}>
        <span style={s.title}>Education</span>
        <button style={s.addBtn} onClick={add}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add
        </button>
      </div>

      {/* Cards */}
      {resume.education.map((edu, i) => (
        <div key={i} style={{ ...s.card, marginBottom: i === resume.education.length - 1 ? 0 : "1rem" }}>
          {fieldMeta.map(({ key, label, placeholder }) => (
            <div key={key}>
              <label style={s.label}>{label}</label>
              <input
                style={s.input}
                type="text"
                placeholder={placeholder}
                value={edu[key]}
                onChange={(e) => update(i, key, e.target.value)}
              />
            </div>
          ))}

          <div style={s.footer}>
            <button style={s.removeBtn} onClick={() => remove(i)}>
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}