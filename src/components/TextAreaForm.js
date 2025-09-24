import React, { useState } from "react";

export default function TextAreaForm(props) {
  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to Uppercase", "success");
  };

  const handleLowClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to Lowercase", "success");
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    props.showAlert("Copied to clipboard!", "success");
  };

  const [text, setText] = useState("");

  const wordsPerMinute = 200;
  const words = text
    .trim()
    .split(/\s+/)
    .filter((element) => {
      return element.length !== 0;
    }).length;

  const totalMinutes = words / wordsPerMinute;
  const totalSeconds = Math.ceil(totalMinutes * 60);

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const formatTime = () => {
    const parts = [];
    if (hours > 0) parts.push(`${hours} hour${hours > 1 ? "s" : ""}`);
    if (minutes > 0) parts.push(`${minutes} minute${minutes > 1 ? "s" : ""}`);
    if (seconds > 0 || parts.length === 0)
      parts.push(`${seconds} second${seconds > 1 ? "s" : ""}`);
    return parts.join(", ");
  };

  return (
    <div
      className={`container text-${props.mode === "light" ? "dark" : "light"}`}
    >
      <h1 className="my-3">{props.heading}</h1>
      <div className="mb-3">
        <textarea
          className="form-control"
          value={text}
          onChange={handleOnChange}
          rows="8"
          style={{
            backgroundColor: props.mode === "light" ? "white" : "transparent",
            color: props.mode === "light" ? "black" : "white",
          }}
        ></textarea>
      </div>
      <button
        disabled={text.length === 0}
        className="btn btn-primary"
        onClick={handleUpClick}
      >
        {props.uppercase}
      </button>
      <button
        disabled={text.length === 0}
        className="mx-1 btn btn-primary"
        onClick={handleLowClick}
      >
        {props.lowerCase}
      </button>
      <button
        disabled={text.length === 0}
        className="mx-1 btn btn-primary"
        onClick={handleCopy}
      >
        {props.clipboard}
      </button>
      <div className="summary my-3">
        <h2 className="mb-2">Your text summary</h2>
        <p>
          {
            text.split(/\s+/).filter((element) => {
              return element.length !== 0;
            }).length
          }{" "}
          words and {text.length} characters
        </p>
        <h3 className="mb-2">Read time</h3>
        <p>Estimated read time: {formatTime()}</p>
        <h4 className="mb-2">Preview</h4>
        <p>{text}</p>
      </div>
    </div>
  );
}
