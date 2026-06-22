"use client";

import { FormEvent, useState } from "react";

export function ApplicationForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <form className="application-form" onSubmit={submit}>
      <div className="field"><label htmlFor="nome">Nome e cognome</label><input id="nome" name="nome" required autoComplete="name" placeholder="Il tuo nome" /></div>
      <div className="field"><label htmlFor="telefono">Telefono</label><input id="telefono" name="telefono" type="tel" required autoComplete="tel" placeholder="+39" /></div>
      <div className="field field-wide"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" placeholder="nome@email.it" /></div>
      <div className="field"><label htmlFor="percorso">Dove vuoi allenarti?</label><select id="percorso" name="percorso" required defaultValue=""><option value="" disabled>Seleziona</option><option>Online</option><option>Milano</option><option>Monza</option><option>Altro</option></select></div>
      <div className="field"><label htmlFor="livello">Livello attuale</label><select id="livello" name="livello" required defaultValue=""><option value="" disabled>Seleziona</option><option>Principiante</option><option>Intermedio</option><option>Avanzato</option></select></div>
      <div className="field field-wide"><label htmlFor="obiettivo">Il tuo obiettivo</label><textarea id="obiettivo" name="obiettivo" required placeholder="Raccontami dove vuoi arrivare" /></div>
      {sent ? <p className="form-success" role="status">Richiesta ricevuta. Ti ricontatterò per valutare il percorso più adatto.</p> : null}
      <button className="button form-submit" type="submit">Invia candidatura <span>↗</span></button>
      <p className="form-note">Nessun impegno. Prima valutiamo insieme obiettivo e percorso.</p>
      {/* TODO: collegare il form a Formspree, EmailJS o API custom */}
    </form>
  );
}
