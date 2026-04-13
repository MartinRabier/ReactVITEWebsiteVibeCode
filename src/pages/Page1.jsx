import { useState } from "react";

const conseils = [
  {
    icon: "💪",
    titre: "Confiance en soi",
    texte:
      "Être un manager efficace nécessite avant tout une confiance en soi solide. Apprenez à valoriser vos compétences et vos réussites passées. Adoptez une posture positive et affirmée face à votre équipe. Une confiance en soi assumée vous permettra de prendre des décisions avec assurance et d'incarner naturellement le leadership.",
  },
  {
    icon: "🤝",
    titre: "Humain",
    texte:
      "N'oubliez pas que vos collaborateurs sont avant tout des êtres humains. Montrez-vous à l'écoute de leurs besoins, de leurs aspirations et de leurs difficultés. Favorisez les échanges personnalisés et la communication ouverte. Une approche bienveillante et empathique renforcera la motivation et l'engagement de votre équipe.",
  },
  {
    icon: "🔁",
    titre: "Retour sur expérience (REX)",
    texte:
      "Prenez régulièrement le temps de faire un retour d'expérience, seul ou avec votre équipe. Identifiez les points forts et les axes d'amélioration. Analysez objectivement ce qui a bien fonctionné ou non. Ce REX vous permettra d'ajuster vos pratiques managériales et d'être plus performant à l'avenir.",
  },
  {
    icon: "🧭",
    titre: "Posture explorateur",
    texte:
      "Adoptez une posture d'explorateur curieux et ouvert aux nouvelles idées. Soyez à l'affût des tendances, des innovations et des meilleures pratiques. Remettez régulièrement en question vos méthodes. Cette posture vous aidera à vous adapter aux évolutions constantes de votre environnement professionnel.",
  },
];

export default function Page1() {
  const [open, setOpen] = useState(null);

  const toggle = (i) => setOpen(open === i ? null : i);

return (
  <div className="page">
    <p className="page-eyebrow">01 — Conseils</p>
    <h1 className="page-title">
      Nos <span>Conseils</span>
    </h1>
    <div className="page-divider" />

    <div className="cards-grid">
      {conseils.map((item, i) => (
        <div
          key={i}
          className={`conseil-card ${open === i ? "conseil-open" : ""}`}
          onClick={() => toggle(i)}
        >
          <div className="conseil-header">
            <span className="conseil-icon">{item.icon}</span>
            <span className="conseil-titre">{item.titre}</span>
            <span className="conseil-chevron">{open === i ? "▲" : "▼"}</span>
          </div>
          <div className="conseil-body">
            <p>{item.texte}</p>
          </div>
        </div>
      ))}
    </div>

    {/* Citation de bas de page */}
    <p className="page-quote">
      "Il existe autant de façon de manager qu'il existe de personnes à manager."
    </p>

  </div>
);
}
