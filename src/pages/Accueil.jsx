export default function Accueil({ onNavigate }) {
  return (
    <section className="home">
      <div className="home-bg" />
      <div className="home-grid" />

      <div className="home-badge">
        <span className="dot" />
        Formation en ligne · Management
      </div>

      <h1 className="home-title">
        <span className="line-accent">Devenez</span>
        <span className="line-filled">Leader.</span>
      </h1>

      {/* ── VIDEO CENTRALE ── Choisissez une option ci-dessous ── */}
      <div className="home-image-wrap">
        <div className="home-image-frame">

          {/* OPTION 1 — Vidéo locale (placez votre fichier dans /public/ et décommentez) :
          <video
            src="/votre-video.mp4"
            controls
            poster="/votre-miniature.jpg"
          />
          */}

          {/* OPTION 2 — YouTube (remplacez VIDEO_ID par l'id de votre vidéo et décommentez) : */
          <iframe
            src="https://www.youtube.com/embed/MOuUOutZ3V4"
            title="Formation Management"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          }

          

        </div>
      </div>

      <div className="home-cta">
        <button className="btn-primary" onClick={() => onNavigate("page1")}>
          Découvrir la formation →
        </button>
        <button className="btn-secondary" onClick={() => onNavigate("page4")}>
          Nous contacter
        </button>
      </div>
    </section>
  );
}
