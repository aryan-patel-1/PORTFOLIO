import { FiArrowUpRight, FiMail } from 'react-icons/fi';

export default function Contact({ standalone = false }) {
  const Heading = standalone ? 'h1' : 'h2';

  return (
    <section className={standalone ? 'section standalone' : 'section'} aria-labelledby="contact-title">
      <div className="contact-panel">
        <div>
          <Heading id="contact-title">On en parle ?</Heading>
          <p>Je recherche une alternance en développement full-stack, au rythme d’une semaine en entreprise et d’une semaine en formation.</p>
        </div>
        <a className="button button--primary" href="mailto:aryanpatel@outlook.fr"><FiMail aria-hidden="true" /> M’écrire <FiArrowUpRight aria-hidden="true" /></a>
      </div>
    </section>
  );
}
