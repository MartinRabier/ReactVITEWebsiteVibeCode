import { useState } from "react";

const conseils = [
  {
    icon: "🙇‍♂️",
    titre: "Sous estimer l'impact des mots",
    texte:
      "Vos paroles ont un poids considérable auprès de votre équipe. Soyez vigilant à la formulation de vos feedbacks et de vos consignes, car ils peuvent avoir un impact direct sur la motivation et la confiance de vos collaborateurs.",
  },
  {
    icon: "🤝",
    titre: "Sous-estimer l'importance des REX",
    texte:
      "Le retour d'expérience (REX) est un outil indispensable pour progresser en tant que manager. Ne le négligez pas, car analyser objectivement vos succès et vos échecs vous permettra d'ajuster en continu vos pratiques.",
  },
  {
    icon: "👬",
    titre: "Négliger le bien-être global de l'équipe",
    texte:
      "Le bien-être de vos collaborateurs ne se résume pas seulement à leurs résultats. Portez attention à leur équilibre de vie, à leur épanouissement personnel et à la qualité de vie au travail. Cela aura un impact direct sur leur engagement.",
  },
  {
    icon: "🙋‍♂️",
    titre: "Freiner l'intrapreneuriat",
    texte:
      "Encouragez l'initiative et l'esprit d'entreprendre au sein de votre équipe. Valorisez les collaborateurs qui osent proposer de nouvelles idées ou prendre des risques mesurés. Cela stimulera la créativité et dynamisera votre organisation.",
  },
  {
    icon: "🪢",
    titre: "Ne pas avoir peur de l'inconnu",
    texte:
      "En tant que manager, vous serez régulièrement confronté à de nouvelles situations, des défis inédits ou des changements imprévus. Plutôt que de les appréhender avec crainte, adoptez une posture ouverte et curieuse. Soyez prêt à sortir de votre zone de confort et à explorer de nouvelles voies. Cette agilité face à l'inconnu vous permettra de vous adapter rapidement et de stimuler l'innovation au sein de votre équipe.",
  },
];

export default function Page3() {
  const [open, setOpen] = useState(null);

  const toggle = (i) => setOpen(open === i ? null : i);

return (
  <div className="page">
    <p className="page-eyebrow">01 — Conseils</p>
    <h1 className="page-title">
      Comportements à <span>éviter</span> à tout prix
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
      "Se tromper une fois est humain, se tromper deux fois est un choix."
    </p>

  </div>
);
}
