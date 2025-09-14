import React from "react";

function ResumeForm({ formData, setFormData }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes("social")) {
      const key = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        social: { ...prev.social, [key]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, profilePic: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="form">
      {/* Personal Info */}
      <div className="section">
        <h3>Personal Info</h3>
        <label>Profile Picture</label>
        <input type="file" accept="image/*" onChange={handleFileChange} />
        <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} />
        <input type="text" name="title" placeholder="Job Title" value={formData.title} onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <input type="text" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
      </div>

      {/* Social */}
      <div className="section">
        <h3>Social Handles</h3>
        <input type="text" name="social.linkedin" placeholder="LinkedIn" value={formData.social.linkedin} onChange={handleChange} />
        <input type="text" name="social.github" placeholder="GitHub" value={formData.social.github} onChange={handleChange} />
        <input type="text" name="social.twitter" placeholder="Twitter" value={formData.social.twitter} onChange={handleChange} />
        <input type="text" name="social.portfolio" placeholder="Portfolio" value={formData.social.portfolio} onChange={handleChange} />
      </div>

      {/* About */}
      <div className="section">
        <h3>About Me</h3>
        <textarea name="about" placeholder="Write about yourself..." value={formData.about} onChange={handleChange}></textarea>
      </div>

      {/* Education */}
      <div className="section">
        <h3>Education</h3>
        <textarea name="education" placeholder="Education details" value={formData.education} onChange={handleChange}></textarea>
      </div>

      {/* Experience */}
      <div className="section">
        <h3>Experience</h3>
        <textarea name="experience" placeholder="Experience details" value={formData.experience} onChange={handleChange}></textarea>
      </div>

      {/* Projects */}
      <div className="section">
        <h3>Projects</h3>
        <textarea name="projects" placeholder="Projects details" value={formData.projects} onChange={handleChange}></textarea>
      </div>

      {/* Certifications */}
      <div className="section">
        <h3>Certifications</h3>
        <textarea name="certifications" placeholder="Certifications details" value={formData.certifications} onChange={handleChange}></textarea>
      </div>

      {/* Languages */}
      <div className="section">
        <h3>Languages</h3>
        <textarea name="languages" placeholder="Languages" value={formData.languages} onChange={handleChange}></textarea>
      </div>
    </div>
  );
}

export default ResumeForm;
