// src/routes/About.jsx
import InfoCard from "../components/InfoCard.jsx";

export default function About() {
  return (
    <section className="page about">
      <h1>About Me</h1>
      <InfoCard
        title="Student Developer"
        content="I’m currently studying as Freshman in AUAF uinversity along side the amazing Coding Bootcamp and focusing on frontend development with React."
        icon="👩‍💻"
      />
      <InfoCard
        title="Design Enthusiast"
        content="I enjoy playful UI details like pastel gradients, rounded buttons, and accessible layouts."
        icon="🎨"
      />
      <InfoCard
        title="Future Goals"
        content="I’m preparing for internships and scholarships while building a portfolio of real projects."
        icon="🚀"
      />
    </section>
  );
}
