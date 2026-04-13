import { useState } from "react";

const faqs = [
  {
    q: "Comment repérer un manager toxique ?",
    a: "Mettre en place des évaluations régulières et anonymes permet aux collaborateurs d’exprimer leur ressenti sur le management et d’identifier d’éventuels comportements problématiques.",
  },
  {
    q: "Comment savoir si l’on est un mauvais manager ?",
    a: "Une baisse de productivité, un manque d’engagement ou une mauvaise ambiance de travail peuvent être des signaux indiquant que le management doit être ajusté.",
  },
  {
    q: "Comment mieux communiquer avec son équipe ?",
    a: "Mettre en place des temps de parole réguliers, comme des réunions d’équipe ou des échanges informels, permet à chacun de s’exprimer et favorise une communication plus fluide.",
  },
  {
    q: "Comment permettre à son équipe de mieux innover ?",
    a: "Créer un environnement de travail sain et laisser de la liberté dans la manière de réaliser les missions encourage la créativité et la prise d’initiative.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  const toggle = (i) => setOpen(open === i ? null : i);

  return (
    <div className="page">
      <p className="page-eyebrow">05 — FAQ</p>
      <h1 className="page-title">
        Questions <span>Fréquentes</span>
      </h1>
      <div className="page-divider" />

      <p className="page-body">
        {/* Ajoutez votre texte d'introduction ici */}
      </p>

      <div className="faq-list">
        {faqs.map((item, i) => (
          <div
            key={i}
            className={`faq-item ${open === i ? "faq-open" : ""}`}
            onClick={() => toggle(i)}
          >
            <div className="faq-question">
              <span>{item.q}</span>
              <span className="faq-icon">{open === i ? "−" : "+"}</span>
            </div>
            <div className="faq-answer">
              <p>{item.a || "Réponse à remplir…"}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
