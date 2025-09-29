import React from "react";
import "./ResponseItem.css";

function ResponseItem({ response }) {
  return (
    <div className="response-item">
      <strong>{response.author}</strong> <br />
      <small>{new Date(response.date).toLocaleString()}</small>
      <p>{response.text}</p>
    </div>
  );
}

export default ResponseItem;
