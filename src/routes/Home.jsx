// src/routes/Home.jsx
import InfoCard from "../components/InfoCard.jsx";
import ProgressBar from "../components/ProgressBar.jsx";

export default function Home() {
  return (
    <section className="page home">
      {/* Intro Section */}
      <div className="home-content">
        <h1 className="home-title">Welcome</h1>
        <p className="home-text">
          Hi, I’m <strong>Zoha Azizi</strong> a student learning web development and building
          projects to practice <span className="highlight">React</span>, accessibility, and design.
          This portfolio shows my progress and experiments.
        </p>
      </div>

      {/* Project Cards Section */}
      <div className="recent-works">
        <h2>Recent Works</h2>
        <div className="works-grid">
          <InfoCard
            title="The Laser Cat"
            content="A playful mini‑project experimenting with Animations and inspired by good old wach-a-mole game!."
            icon="🐱"
          />
          <a href="https://shiturstupid.github.io/The-Laser-Cat/" className="project-link">View Project</a>

          <InfoCard
            title="Movie Theater Booking Page"
            content="A simple Movie Booking PAge, is not responsive."
            icon="🎬"
          />
          <a href="https://shiturstupid.github.io/movietheaterbooking/" className="project-link">View Project</a>

          <InfoCard
            title="Freelace Manager"
            content="A simple web page to track a Freelace buisness custumer."
            icon="📊"
          />
          <a href="https://shiturstupid.github.io/freelance-manager-/" className="project-link">View Project</a>
        </div>
      </div>

      {/* Progress Bars Section */}
      <div className="progress-section">
        <h2>My Progress</h2>
        <div className="progress-bars">
          <div>
            <label>Skills</label>
            <ProgressBar value={50} /> {/* middle */}
          </div>
          <div>
            <label>Creativity</label>
            <ProgressBar value={75} /> {/* high but not max */}
          </div>
          <div>
            <label>Curiosity</label>
            <ProgressBar value={90} /> {/* highest */}
          </div>
        </div>
      </div>
    </section>
  );
}
