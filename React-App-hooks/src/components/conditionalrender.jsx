import React, { useState } from "react";

export default function Conditionalrender() {
  const [darkbg, setDarkbg] = useState(false);

  const styles = {
    backgroundColor: darkbg ? "#222" : "#fff",
    color: darkbg ? "#fff" : "#222",
    minHeight: "100vh",
    padding: "20px",
  };

  return (
    <div style={styles}>
      <h1>Theme toggle</h1>
      <button onClick={() => setDarkbg((prev) => !prev)}>Theme Toggle</button>
    </div>
  );
}

