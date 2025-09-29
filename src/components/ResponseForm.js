import React, { useState } from "react";
import "./ResponseForm.css";

function ResponseForm({ onSubmit }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit(text);
    setText("");
  };

  return (
    <form className="response-form" onSubmit={handleSubmit}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your response..."
      />
      <button type="submit">Add Response</button>
    </form>
  );
}

export default ResponseForm;
