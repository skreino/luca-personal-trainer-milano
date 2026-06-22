import Image from "next/image";
import { ApplicationForm } from "@/components/application-form";
import { Faq } from "@/components/faq";
import { Navigation } from "@/components/navigation";

const method = [
  ["01", "Analisi", "Obiettivo, livello, stile di vita."],
  ["02", "Strategia", "Allenamento e linee guida su misura."],
  ["03", "Controllo", "Check, supporto e adattamenti."],
  ["04", "Evoluzione", "Progressi che restano nel tempo."],
];

const programs = [
  { number: "01", title: "Coaching Online", note: "Ovunque ti alleni", items: ["Piano personalizzato", "Linee guida alimentari", "Check e supporto online"], featured: false },
  { number: "02", title: "Personal Training", note: "Milano & Monza", items: ["Allenamento 1:1", "Tecnica e programmazione", "Focus estetica, forza e postura"], featured: true },
  { number: "03", title: "Donna & Gare", note: "Preparazione specifica", items: ["Focus glutei e gambe", "Ricomposizione corporea", "Preparazione bikini e fitness"], featured: false },
];

const results = [
  {
    src: "/assets/result-back.jpg",
    alt: "Trasformazione prima e dopo di schiena, spalle e braccia",
    number: "01",
    title: "Forza & definizione",
    note: "Percorso di ricomposizione",
    className: "result-card--wide",
  },
  {
    src: "/assets/result-side.jpg",
    alt: "Trasformazione prima e dopo della composizione corporea",
    number: "02",
    title: "Ricomposizione",
    note: "Percorso donna",
    className: "result-card--square",
  },
  {
    src: "/assets/result-stage.webp",
    alt: "Luca con un'atleta premiata con medaglia e trofei dopo una gara",
    number: "03",
    title: "Preparazione gara",
    note: "Il lavoro portato sul palco",
    className: "result-card--portrait",
  },
];

function ArrowIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M7 4h9v9" /></svg>;
}

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <span id="top" className="anchor-top" />
      <a className="skip-link" href="#main-content">Vai al contenuto principale</a>
      <Navigation />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy entrance">
          <p className="kicker"><span /> Luca Personal Trainer · Milano</p>
          <h1 id="hero-title">Il fisico<br />che vuoi.<br /><em>Il metodo</em><br />che ti manca.</h1>
          <p className="hero-lead">Coaching individuale per trasformare corpo, forza e abitudini. Senza improvvisare.</p>
          <div className="hero-actions">
            <a className="button" href="#candidatura">Inizia il percorso <ArrowIcon /></a>
            <a className="text-link" href="#metodo">Scopri il metodo <span>↓</span></a>
          </div>
          <div className="hero-proof"><div><strong>15+</strong><span>anni di esperienza</span></div><i /><div><strong>1:1</strong><span>strategia personale</span></div></div>
        </div>
        <div className="hero-visual entrance entrance-delay">
          <Image src="/assets/luca-shirt-car.jpg" alt="Luca, personal trainer a Milano e Monza" fill priority sizes="(max-width: 800px) 100vw, 48vw" />
          <div className="hero-visual-shade" />
          <p className="hero-vertical">Elite coaching · Milano / Monza</p>
          <div className="hero-stamp"><span>Costruisci</span><strong>Disciplina</strong><span>Ogni giorno</span></div>
        </div>
        <div className="hero-word" aria-hidden="true">LPT</div>
      </section>

      <div className="ticker" aria-label="Specializzazioni"><div><span>PERSONAL TRAINING</span><i>◆</i><span>COACHING ONLINE</span><i>◆</i><span>EDUCAZIONE ALIMENTARE</span><i>◆</i><span>PREPARAZIONE DONNA</span><i>◆</i><span>PERSONAL TRAINING</span></div></div>

      <section className="manifesto section-shell" id="metodo">
        <div className="section-index">01 / METODO</div>
        <div className="manifesto-copy">
          <p className="kicker"><span /> Non ti manca la motivazione</p>
          <h2>Ti serve una direzione.<br /><em>E qualcuno che</em><br />non ti lasci mollare.</h2>
        </div>
        <p className="manifesto-note">Una scheda non basta. Il metodo parte da te, misura i progressi e cambia insieme al tuo corpo.</p>
        <div className="method-grid">
          {method.map(([number, title, copy]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}
        </div>
      </section>

      <section className="programs section-shell" id="percorsi">
        <div className="section-heading"><div><div className="section-index">02 / PERCORSI</div><h2>Un obiettivo.<br /><em>Tre strade.</em></h2></div><p>Il percorso cambia. Il livello di attenzione no.</p></div>
        <div className="program-grid">
          {programs.map((program) => <article className={program.featured ? "featured" : ""} key={program.number}>
            <div className="program-top"><span>{program.number}</span>{program.featured ? <b>PIÙ RICHIESTO</b> : null}</div>
            <p className="program-note">{program.note}</p><h3>{program.title}</h3>
            <ul>{program.items.map((item) => <li key={item}>{item}</li>)}</ul>
            <a href="#candidatura" aria-label={`Candidati per ${program.title}`}><span>Scopri il percorso</span><ArrowIcon /></a>
          </article>)}
        </div>
      </section>

      <section className="result" id="luca">
        <div className="result-image"><Image src="/assets/luca-beach.jpg" alt="Il risultato di allenamento, metodo e disciplina" fill sizes="(max-width: 800px) 100vw, 50vw" /></div>
        <div className="result-content"><div className="section-index">03 / IL COACH</div><p className="kicker"><span /> Più di un personal trainer</p><h2>Il risultato<br />non si aspetta.<br /><em>Si costruisce.</em></h2><p>Da oltre 15 anni Luca unisce esperienza sul campo, personal training ed educazione alimentare in un metodo concreto: capire il punto di partenza, definire la strategia, seguire l’evoluzione.</p><div className="credentials"><span>15+ anni</span><span>Master PT</span><span>Educatore alimentare</span><span>Milano & Monza</span></div></div>
      </section>

      <section className="client-results section-shell" id="risultati">
        <div className="results-heading">
          <div><div className="section-index">04 / RISULTATI REALI</div><h2>Il metodo<br /><em>lascia il segno.</em></h2></div>
          <div className="results-intro"><p>Corpi diversi. Obiettivi diversi. Una direzione precisa: costruire un risultato visibile e sostenibile.</p><a className="text-link" href="#candidatura">Costruisci il tuo percorso <span>↘</span></a></div>
        </div>
        <div className="results-grid">
          {results.map((result) => (
            <figure className={`result-card ${result.className}`} key={result.src}>
              <div className="result-card__image"><Image src={result.src} alt={result.alt} fill sizes="(max-width: 767px) 100vw, 42vw" /></div>
              <figcaption><span>{result.number}</span><div><strong>{result.title}</strong><small>{result.note}</small></div></figcaption>
            </figure>
          ))}
        </div>
        <p className="results-disclaimer">I risultati sono individuali e dipendono dal punto di partenza, dalla costanza e dall’aderenza al percorso.</p>
      </section>

      <section className="faq-section section-shell" id="faq"><div className="faq-heading"><div className="section-index">05 / FAQ</div><h2>Prima di<br /><em>iniziare.</em></h2><p>Le risposte essenziali, senza giri di parole.</p></div><Faq /></section>

      <section className="contact" id="candidatura">
        <div className="contact-intro"><div className="section-index">06 / CANDIDATURA</div><p className="kicker"><span /> Il primo passo</p><h2>Il tuo futuro fisico<br /><em>inizia qui.</em></h2><p>Raccontami il tuo obiettivo. Valuteremo se e come lavorare insieme.</p><div className="contact-image"><Image src="/assets/luca-car-black.jpg" alt="Luca Personal Trainer" fill sizes="(max-width: 800px) 100vw, 42vw" /></div></div>
        <ApplicationForm />
      </section>

      <footer><a className="brand footer-brand" href="#top"><Image src="/assets/logo.png" alt="Luca Personal Trainer Milano" width={150} height={86} /></a><p>Milano · Monza · Online</p><div><a href="#metodo">Metodo</a><a href="#percorsi">Percorsi</a><a href="#risultati">Risultati</a><a href="#faq">FAQ</a><a href="https://wa.me/39NUMERODAINSTALLARE">WhatsApp</a></div><small>© 2026 Luca Personal Trainer Milano</small></footer>

      {/* TODO: sostituire NUMERODAINSTALLARE con il numero reale del cliente */}
      <a className="whatsapp" href="https://wa.me/39NUMERODAINSTALLARE?text=Ciao%20Luca%2C%20vorrei%20informazioni%20sul%20percorso%20di%20coaching." aria-label="Contatta Luca su WhatsApp"><span>WA</span></a>
    </main>
  );
}
