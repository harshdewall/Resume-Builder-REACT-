import React, { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { FaLinkedin, FaGithub, FaTwitter, FaGlobe } from "react-icons/fa"; //  social icons

function ResumePreview({ data, template, themeColor }) {
  const previewRef = useRef();

  const handleDownload = () => {
    const input = previewRef.current;
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "pt", "a4");
      pdf.addImage(
        imgData,
        "PNG",
        0,
        0,
        pdf.internal.pageSize.getWidth(),
        pdf.internal.pageSize.getHeight()
      );
      pdf.save("resume.pdf");
    });
  };

  const section = (title, content) =>
    content && (
      <>
        <h3>{title}</h3>
        <p>{content}</p>
      </>
    );

  //  Social media renderer (icons + text)
  const renderSocials = () => (
    <div className="social-icons">
      {data.social.linkedin && (
        <p>
          <FaLinkedin size={14} /> LinkedIn: {data.social.linkedin}
        </p>
      )}
      {data.social.github && (
        <p>
          <FaGithub size={14} /> GitHub: {data.social.github}
        </p>
      )}
      {data.social.twitter && (
        <p>
          <FaTwitter size={14} /> Twitter: {data.social.twitter}
        </p>
      )}
      {data.social.portfolio && (
        <p>
          <FaGlobe size={14} /> Website: {data.social.portfolio}
        </p>
      )}
    </div>
  );

  const renderTemplate = () => {
    switch (template) {
      case "sidebar":
        return (
          <div className="sidebar-template">
            <div className="sidebar" style={{ background: themeColor }}>
              {data.profilePic && (
                <img src={data.profilePic} alt="profile" className="profile-pic" />
              )}
              <h2>{data.name}</h2>
              <p>{data.title}</p>
              <p>{data.email}</p>
              <p>{data.phone}</p>
              {renderSocials()}
              {section("Languages", data.languages)}
            </div>
            <div className="main">
              {section("About Me", data.about)}
              {section("Education", data.education)}
              {section("Experience", data.experience)}
              {section("Projects", data.projects)}
              {section("Certifications", data.certifications)}
            </div>
          </div>
        );

      case "modern":
        return (
          <div
            className="modern-template"
            style={{ borderTop: `6px solid ${themeColor}` }}
          >
            {data.profilePic && (
              <img src={data.profilePic} alt="profile" className="profile-pic" />
            )}
            <h1>{data.name}</h1>
            <h2>{data.title}</h2>
            <p>
              {data.email} | {data.phone}
            </p>
            {renderSocials()}
            {section("About Me", data.about)}
            {section("Education", data.education)}
            {section("Experience", data.experience)}
            {section("Projects", data.projects)}
            {section("Certifications", data.certifications)}
            {section("Languages", data.languages)}
          </div>
        );

      case "minimal":
        return (
          <div className="minimal-template" style={{ color: themeColor }}>
            {data.profilePic && (
              <img src={data.profilePic} alt="profile" className="profile-pic" />
            )}
            <h2>{data.name}</h2>
            <p>{data.title}</p>
            <p>
              {data.email} | {data.phone}
            </p>
            {renderSocials()}
            {section("About Me", data.about)}
            {section("Education", data.education)}
            {section("Experience", data.experience)}
            {section("Projects", data.projects)}
            {section("Certifications", data.certifications)}
            {section("Languages", data.languages)}
          </div>
        );

      default:
        return (
          <div
            className="default-template"
            style={{ borderLeft: `6px solid ${themeColor}` }}
          >
            {data.profilePic && (
              <img src={data.profilePic} alt="profile" className="profile-pic" />
            )}
            <h1>{data.name}</h1>
            <h2>{data.title}</h2>
            <p>
              {data.email} | {data.phone}
            </p>
            {renderSocials()}
            {section("About Me", data.about)}
            {section("Education", data.education)}
            {section("Experience", data.experience)}
            {section("Projects", data.projects)}
            {section("Certifications", data.certifications)}
            {section("Languages", data.languages)}
          </div>
        );
    }
  };

  return (
    <div className="preview">
      <div className="resume" ref={previewRef}>
        {renderTemplate()}
      </div>
      <button
        className="download-btn"
        style={{ background: themeColor }}
        onClick={handleDownload}
      >
        Download PDF
      </button>
    </div>
  );
}

export default ResumePreview;
