import React from "react";

function Header() {
  return (
    <header className="header">
      <h2>Student Portal</h2>

      <nav>
        <a href="/">Home</a>
        <a href="#students">Students</a>
      </nav>
    </header>
  );
}

export default Header;