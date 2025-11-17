// src/components/ProgressBar.jsx
export default function ProgressBar({ value }) {
  return (
    <div className="progressbar">
      <div
        className="progress-fill"
        style={{ width: `${value}%` }}
      ></div>
    </div>
  );
}

