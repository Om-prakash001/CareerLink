import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ResumePreview({ resume, previewRef, downloadPDF }) {
  return (
    <div className="bg-white text-black rounded-2xl p-4 overflow-hidden">
      
      {/* BUTTON */}
      <button
        onClick={downloadPDF}
        className="mb-3 px-4 py-2 bg-indigo-600 text-white rounded-xl"
      >
        Download PDF
      </button>

      {/* PREVIEW */}
      <div className="flex justify-center">
        <div
          ref={previewRef}
          className="bg-white text-black shadow-lg w-full max-w-[800px] min-h-[1100px] p-8 font-sans leading-relaxed"
        >

          {/* HEADER */}
          <div className="text-center border-b pb-4">
            <h1 className="text-3xl font-bold tracking-wide">
              {resume?.personal?.name || "Your Name"}
            </h1>

            <p className="text-gray-700 text-lg">
              {resume?.personal?.role || "Your Role"}
            </p>

            <div className="flex justify-center flex-wrap gap-4 text-sm mt-2 text-gray-600">
              <span className="flex items-center gap-1">
                <Mail size={12} /> {resume?.personal?.email || "email@example.com"}
              </span>
              <span className="flex items-center gap-1">
                <Phone size={12} /> {resume?.personal?.phone || "1234567890"}
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={12} /> {resume?.personal?.location || "Your Location"}
              </span>
            </div>
          </div>

          {/* SUMMARY */}
          {resume?.summary && (
            <Section title="Summary">
              <p className="text-sm text-gray-700">
                {resume.summary}
              </p>
            </Section>
          )}

          {/* SKILLS */}
          {resume?.skills?.some(s => s.trim()) && (
            <Section title="Skills">
              <div className="flex flex-wrap gap-2">
                {resume.skills
                  .filter(s => s.trim())
                  .map((s, i) => (
                    <span
                      key={i}
                      className="border border-gray-300 px-2 py-1 text-xs rounded"
                    >
                      {s}
                    </span>
                  ))}
              </div>
            </Section>
          )}

          {/* EXPERIENCE */}
          {resume?.experience?.some(e => e.company) && (
            <Section title="Experience">
              {resume.experience.map((exp, i) => (
                <div key={i} className="mb-4">
                  <div className="flex justify-between text-sm font-semibold">
                    <span>{exp.role}</span>
                    <span className="text-gray-500">{exp.dates}</span>
                  </div>

                  <div className="text-sm text-gray-700">
                    {exp.company}
                  </div>

                  <p className="text-xs text-gray-600 mt-1">
                    {exp.desc}
                  </p>
                </div>
              ))}
            </Section>
          )}

          {/* PROJECTS */}
          {resume?.projects?.some(p => p.name) && (
            <Section title="Projects">
              {resume.projects.map((proj, i) => (
                <div key={i} className="mb-4">
                  <div className="flex justify-between text-sm font-semibold">
                    <span>{proj.name}</span>
                    <span className="text-gray-500 text-xs">
                      {proj.tech}
                    </span>
                  </div>

                  <p className="text-xs text-gray-600">
                    {proj.desc}
                  </p>

                  {proj.link && (
                    <p className="text-xs text-blue-600">
                      {proj.link}
                    </p>
                  )}
                </div>
              ))}
            </Section>
          )}

          {/* EDUCATION */}
          {resume?.education?.some(e => e.school) && (
            <Section title="Education">
              {resume.education.map((edu, i) => (
                <div key={i} className="mb-3 text-sm">
                  <div className="flex justify-between font-semibold">
                    <span>{edu.degree}</span>
                    <span className="text-gray-500">
                      {edu.dates}
                    </span>
                  </div>

                  <div className="text-gray-700">
                    {edu.school}
                  </div>
                </div>
              ))}
            </Section>
          )}

        </div>
      </div>
    </div>
  );
}

/* Section Component */
const Section = ({ title, children }) => (
  <div className="mt-6">
    <h2 className="text-sm font-bold uppercase border-b pb-1 mb-2 tracking-wide text-gray-800">
      {title}
    </h2>
    {children}
  </div>
);