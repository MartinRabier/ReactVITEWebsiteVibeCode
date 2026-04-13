import { useState } from "react";

const conseils = [
  {
    icon: "🤌",
    titre: "La stratégie des spéciales",
    texte:
      "Cette méthode consiste à identifier les points forts de chaque membre de l’équipe afin de les utiliser au mieux dans le travail collectif. En valorisant les compétences naturelles de chacun, le manager favorise l’efficacité et la motivation du groupe.",
  },
  {
    icon: "🍾",
    titre: "La fête de la défaite",
    texte:
      "Inspirée de pratiques utilisées chez Google, cette approche consiste à organiser des moments où les collaborateurs partagent leurs erreurs ou projets ratés. L’objectif est de transformer les échecs en apprentissages et de créer une culture où l’on ose expérimenter.",
  },
  {
    icon: "📕",
    titre: "La technique des cartons",
    texte:
      "Utilisée notamment chez Michelin, cette technique repose sur deux types de signalement : un carton vert pour les problèmes que l’équipe peut résoudre elle-même et un carton rouge pour ceux nécessitant une intervention extérieure. Elle facilite la communication et la remontée d’informations vers le management.",
  },
  {
    icon: "👩‍🔧",
    titre: "Les entretiens individuels",
    texte:
      "Les entretiens individuels permettent au manager d’échanger régulièrement avec chaque collaborateur sur ses objectifs, ses difficultés et son développement professionnel. Ils renforcent la confiance et permettent d’accompagner plus efficacement chaque membre de l’équipe.",
  },
];

export default function Page4() {
  const [open, setOpen] = useState(null);

  const toggle = (i) => setOpen(open === i ? null : i);

return (
  <div className="page">
    <p className="page-eyebrow">01 — Conseils</p>
    <h1 className="page-title">
      Méthodes <span>innovantes</span> à préconiser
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
      "Les organisations qui n’innovent pas dans leur management finissent par freiner l’innovation partout ailleurs."
    </p>

  </div>
);
}
