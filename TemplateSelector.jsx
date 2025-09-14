import React from "react";

function TemplateSelector({ template, setTemplate, themeColor, setThemeColor }) {
  return (
    <div className="template-selector">
      <label>Select Template: </label>
      <select value={template} onChange={(e) => setTemplate(e.target.value)}>
        <option value="default">Default</option>
        <option value="sidebar">Sidebar</option>
        <option value="modern">Modern</option>
        <option value="minimal">Minimal</option>
      </select>

      <label> Theme Color: </label>
      <input type="color" value={themeColor} onChange={(e) => setThemeColor(e.target.value)} />
    </div>
  );
}

export default TemplateSelector;
