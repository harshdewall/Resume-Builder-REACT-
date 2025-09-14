import React, { useState } from "react";
import Navbar from "./components/Navbar";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import TemplateSelector from "./components/TemplateSelector";
import "./styles.css";

function App() {
  const [formData, setFormData] = useState({
    profilePic: "",
    name: "",
    title: "",
    email: "",
    phone: "",
    social: { linkedin: "", github: "", twitter: "", portfolio: "" },
    about: "",
    education: "",
    experience: "",
    projects: "",
    certifications: "",
    languages: "",
  });

  const [template, setTemplate] = useState("default");
  const [themeColor, setThemeColor] = useState("#2563eb");

  return (
    <div>
      <Navbar themeColor={themeColor} />

      <div className="container">
        <ResumeForm formData={formData} setFormData={setFormData} />
        <div className="preview-side">
          <TemplateSelector
            template={template}
            setTemplate={setTemplate}
            themeColor={themeColor}
            setThemeColor={setThemeColor}
          />
          <ResumePreview data={formData} template={template} themeColor={themeColor} />
        </div>
      </div>
    </div>
  );
}

export default App;
