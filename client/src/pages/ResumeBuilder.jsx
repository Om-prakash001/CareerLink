import React, { useState, useRef, useEffect } from "react";
import ResumeForm from "../components/resume/ResumeForm";
import ResumePreview from "../components/resume/ResumePreview.jsx";
import html2canvas from "html2canvas-pro";
import { jsPDF } from "jspdf";

const defaultResume = {
  personal: { name: "", email: "", role: "", phone: "", location: "" },
  summary: "",
  education: [{ school: "", degree: "", dates: "" }],
  skills: [""],
  projects: [{ name: "", desc: "", tech: "", link: "" }],
  experience: [{ company: "", role: "", dates: "", desc: "" }],
};

export default function ResumeBuilder() {
  const [resume, setResume] = useState(defaultResume);
  const previewRef = useRef();

  useEffect(() => {
    const saved = localStorage.getItem("resumeData");
    if (saved) setResume(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("resumeData", JSON.stringify(resume));
  }, [resume]);

  const downloadPDF = async () => {
    const element = previewRef.current;
    if (!element) return;

    // TEMP: set A4 size
    element.style.width = "210mm";

    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: "#ffffff",
    });

    // RESET after capture
    element.style.width = "100%";

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
    pdf.save("resume.pdf");
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6 p-4 bg-gray-950 min-h-screen">
      <ResumeForm resume={resume} setResume={setResume} />
      <ResumePreview
        resume={resume}
        previewRef={previewRef}
        downloadPDF={downloadPDF}
      />
    </div>
  );
}