import { useEffect, useRef, useState } from "react";

export default function ValueDisplay({ value }) {
  const prevRef = useRef("");
  const [prevValue, setPrevValue] = useState("");

  useEffect(() => {
    setPrevValue(prevRef.current);
    prevRef.current = value;
  }, [value]);

  return (
    <div>
      <p className="row">
        <span className="label">Current Value:</span> {value || "—"}
      </p>
      <p className="row">
        <span className="label">Previous Value:</span> {prevValue || "—"}
      </p>
    </div>
  );
}
