import React from "react";

function Navbar({ themeColor }) {
  return (
    <nav className="navbar" style={{ background: themeColor }}>
      <h1>Resume Builder</h1>
    </nav>
  );
}
export default Navbar;

