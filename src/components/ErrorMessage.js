import React from "react";
import "./ErrorMessage.css";

const ErrorMessage = ({ message }) => (
  <div className="error-box">
    <p>{message || "Something went wrong. Please try again."}</p>
  </div>
);

export default ErrorMessage;
