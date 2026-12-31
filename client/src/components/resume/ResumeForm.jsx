import React from "react";
import PersonalForm from "./PersonalForm";
import EducationForm from "./EducationForm";
import SkillsForm from "./SkillsForm";
import ProjectsForm from "./ProjectsForm";
import ExperienceForm from "./ExperienceForm";

export default function ResumeForm({ resume, setResume }) {
  return (
    <div className="h-[170vh] bg-white/5 backdrop-blur-md p-5 rounded-2xl border border-white/10 flex flex-col">
      
      {/* HEADER (Sticky) */}
      <div className="sticky top-0 z-10 bg-gray-950 pb-3 mb-3">
        <h2 className="text-xl font-bold text-indigo-400">
          Edit Resume
        </h2>
        <p className="text-sm text-gray-400">
          Fill your details to generate a professional resume
        </p>
      </div>

      {/* SCROLL AREA */}
      <div className="overflow-y-auto pr-2 space-y-4 scrollbar-thin scrollbar-thumb-indigo-500 scrollbar-track-transparent">
        
        <FormSection title="Personal Information">
          <PersonalForm resume={resume} setResume={setResume} />
        </FormSection>

        <FormSection title="Education">
          <EducationForm resume={resume} setResume={setResume} />
        </FormSection>

        <FormSection title="Skills">
          <SkillsForm resume={resume} setResume={setResume} />
        </FormSection>

        <FormSection title="Projects">
          <ProjectsForm resume={resume} setResume={setResume} />
        </FormSection>

        <FormSection title="Experience">
          <ExperienceForm resume={resume} setResume={setResume} />
        </FormSection>

      </div>
    </div>
  );
}

/* 🔹 Reusable Section Wrapper */
const FormSection = ({ title, children }) => (
  <div className="bg-white/5 border border-white/10 rounded-xl p-4">
    <h3 className="text-sm font-semibold text-indigo-300 mb-3 uppercase tracking-wide">
      {title}
    </h3>
    {children}
  </div>
);