  import React, { useState } from "react";
  const Greetings = ({ pageTitle, greetingFrom, defaultInput, defaultEmail }) => {
  const [inputValue, setInputValue] = useState(defaultInput || "");
  const [emailValue, setEmailValue] = useState(defaultEmail || "");

  return (
    <div style={{ marginBottom: "16px" }}>
      <h1>Welcome To {pageTitle} Page!</h1>
      <h3>Greetings From: {greetingFrom}</h3>

      {pageTitle === "Home" && (
        <>
          <label>Featured Character: </label>
          <input
            type="text"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
          />
          <h2>{inputValue}</h2>
        </>
      )}

      {pageTitle === "About" && (
        <>
          <label>Student Username: </label>
          <input
            type="text"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
          />
          <h2>{inputValue}</h2>
        </>
      )}

      {pageTitle === "Contact" && (
        <>
          <label>Contact Email: </label>
          <input
            type="email"
            value={emailValue}
            onChange={(event) => setEmailValue(event.target.value)}
          />
          <h2>{emailValue}</h2>
        </>
      )}
    </div>
  );
};

export default Greetings;