// src/components/FeedbackCard.jsx
import { useState } from "react";

export default function FeedbackCard() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message sent: ${message}`);
    setMessage("");
  };

  return (
    <article className="feedback-card">
      <h2>Send me a message</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your feedback here..."
          rows="4"
          required
        />
        <button type="submit">Send</button>
      </form>
    </article>
  );
}
