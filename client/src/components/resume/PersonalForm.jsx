import React from "react";
import { User, Briefcase, Mail, Phone, MapPin } from "lucide-react";

const fields = [
  { name: "name", icon: User, placeholder: "Your full name", type: "text" },
  { name: "role", icon: Briefcase, placeholder: "Your job title", type: "text" },
  { name: "email", icon: Mail, placeholder: "you@example.com", type: "email" },
  { name: "phone", icon: Phone, placeholder: "+1 555 000 0000", type: "tel" },
  { name: "location", icon: MapPin, placeholder: "City, Country", type: "text" },
];

export default function PersonalForm({ resume, setResume }) {
  const update = (field, value) => {
    setResume(prev => ({
      ...prev,
      personal: { ...prev.personal, [field]: value }
    }));
  };

  return (
    <div style={{ background: "#030712", border: "1px solid #222", borderRadius: 16, padding: "2rem", maxWidth: 600 }}>
      <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "#7C86FF", marginBottom: "2rem" }}>
        Personal Info
      </p>

      {fields.map(({ name, icon: Icon, placeholder, type }, i) => (
        <div key={name} style={{ marginBottom: i === fields.length - 1 ? 0 : "1.25rem" }}>
          {/* divider after role */}
          {i === 2 && <div style={{ height: 1, background: "#161616", margin: "1.5rem 0" }} />}

          <label style={{ display: "block", fontSize: 10, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "#f3f3f3", marginBottom: 6 }}>
            {name.charAt(0).toUpperCase() + name.slice(1)}
          </label>

          <div className="group" style={{ display: "flex", alignItems: "center", gap: 10, background: "#161616", border: "1px solid #1e1e1e", borderRadius: 10, padding: "11px 14px" }}>
            <Icon size={15} style={{ color: "#d4c1c1", flexShrink: 0 }} />
            <input
              type={type}
              value={resume.personal[name]}
              onChange={(e) => update(name, e.target.value)}
              placeholder={placeholder}
              style={{ fontSize: 13.5, color: "#ccc", background: "transparent", border: "none", outline: "none", width: "100%" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}