"use client";

import { useState } from "react";

const items = [
  ["Il coaching online funziona anche fuori Milano?", "Sì. Programma, check e supporto sono gestiti online e adattati ai tuoi spazi e alla tua attrezzatura."],
  ["Devo essere già allenato?", "No. Il punto di partenza è il tuo livello attuale, che tu sia principiante, intermedio o avanzato."],
  ["Il percorso include l’alimentazione?", "Include educazione alimentare e linee guida coordinate con allenamento, obiettivo e stile di vita."],
  ["Dopo quanto vedo risultati?", "Dipende dal punto di partenza e dalla costanza. Il focus è produrre progressi misurabili e sostenibili, non promesse rapide."],
];

export function Faq() {
  const [active, setActive] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {items.map(([question, answer], index) => {
        const open = active === index;
        return (
          <article className={`faq-item ${open ? "is-open" : ""}`} key={question}>
            <button type="button" id={`faq-button-${index}`} aria-controls={`faq-panel-${index}`} aria-expanded={open} onClick={() => setActive(open ? null : index)}>
              <span className="faq-index">0{index + 1}</span>
              <span>{question}</span>
              <span className="faq-icon" aria-hidden="true">+</span>
            </button>
            <div className="faq-answer" id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-button-${index}`} aria-hidden={!open}><p>{answer}</p></div>
          </article>
        );
      })}
    </div>
  );
}
