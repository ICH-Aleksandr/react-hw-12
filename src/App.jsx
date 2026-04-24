import { useState } from "react";
import "./App.css";
import ValueDisplay from "./components/valueDisplay";

export default function App() {
  const [text, setText] = useState("");

  return (
    <div className="app">
      <div className="topLine" />

      <h1 className="title">Current and Previous Value</h1>

      <input
        className="input"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <ValueDisplay value={text} />
    </div>
  );
}
