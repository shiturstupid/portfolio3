// src/components/InfoCard.jsx
export default function InfoCard({ title, content, icon }) {
  return (
    <article className="info-card">
      <div className="info-icon" aria-hidden="true">{icon}</div>
      <div className="info-body">
        <h2 className="info-title">{title}</h2>
        <p className="info-content">{content}</p>
      </div>
    </article>
  );
}
