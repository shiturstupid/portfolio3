// src/routes/Contact.jsx
import InfoCard from "../components/InfoCard.jsx";
import FeedbackCard from "../components/FeedbackCard.jsx";

export default function Contact() {
  return (
    <section className="page contact">
      <h1>Contact</h1>
      <div className="contact-content">
        <div className="contact-info">
          <InfoCard
            title="Email"
            content="Zmazizi2000@gmail.com"
            icon="📧"
          />
          <InfoCard
            title="GitHub"
            content="github.com/Shiturstupid"
            icon="💻"
          />
          <InfoCard
            title="Location"
            content="Kabul, Afghanistan"
            icon="📍"
          />
        </div>

        {/* Feedback form only here */}
        <FeedbackCard />
      </div>
    </section>
  );
}

