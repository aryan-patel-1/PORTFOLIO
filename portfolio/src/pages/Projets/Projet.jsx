import { FiArrowUpRight, FiCreditCard, FiGlobe } from 'react-icons/fi';

const professionalProjects = [
  {
    name: 'Patecode',
    role: 'Fondateur · SaaS de fidélité',
    description: 'Une plateforme pour les commerces, avec des cartes Apple Wallet et Google Wallet, des QR codes et un suivi des points. J’ai développé la gestion des comptes commerçants, l’API et les paiements en ligne.',
    tools: ['Next.js', 'TypeScript', 'PHP', 'MySQL', 'Stripe'],
    url: 'https://patecode.fr',
    icon: <FiCreditCard />,
    theme: 'wallet',
  },
  {
    name: 'Aryweb',
    role: 'Développeur web freelance',
    description: 'Des sites vitrines sur mesure pour les indépendants et les commerces, de la conception responsive à la mise en ligne, pour présenter leurs services et recevoir des demandes.',
    tools: ['Next.js', 'React', 'Tailwind CSS'],
    url: 'https://aryweb.fr',
    icon: <FiGlobe />,
    theme: 'web',
  },
];

const academicProjects = [
  ['Abricot', 'Kanban et gestion de tâches', 'Next.js · API REST', null, 'https://github.com/aryan-patel-1/frontend-abricot-p7'],
  ['Kasa', 'Plateforme de location', 'React · API', 'https://kasa-six-theta.vercel.app/', 'https://github.com/aryan-patel-1/KASA'],
  ['Argent Bank', 'Application bancaire', 'Redux Toolkit', 'https://argent-bank-frontend-ku1p.vercel.app/', 'https://github.com/aryan-patel-1/ArgentBank-Frontend'],
  ['Nina Carducci', 'Référencement et accessibilité', 'Lighthouse · Schema.org', 'https://aryan-patel-1.github.io/nina-carducci-p8/', 'https://github.com/aryan-patel-1/nina-carducci-p8'],
  ['Booki', 'Réservation d’hébergements', 'HTML · CSS', 'https://aryan-patel-1.github.io/BOOKI-P3/', 'https://github.com/aryan-patel-1/BOOKI-P3'],
  ['Ohmyfood', 'Menus de restaurants', 'HTML · Sass', 'https://aryan-patel-1.github.io/OHMYFOOD/', 'https://github.com/aryan-patel-1/OHMYFOOD'],
];

export default function Projet({ standalone = false }) {
  const Heading = standalone ? 'h1' : 'h2';

  return (
    <section className={standalone ? 'section standalone' : 'section'} aria-labelledby="projects-title">
      <div className="section-heading">
        <Heading id="projects-title">Projets & réalisations</Heading>
        <span>2026</span>
      </div>
      <div className="project-grid">
        {professionalProjects.map(({ name, role, description, tools, url, icon, theme }) => (
          <article className="project" key={name}>
            <div className={`project-cover project-cover--${theme}`} aria-hidden="true">
              <div className="project-emblem">{icon}</div>
              <span>{name}</span>
            </div>
            <div className="project-content">
              <p className="project-role">{role}</p>
              <h3><a href={url}>{name} <FiArrowUpRight aria-hidden="true" /></a></h3>
              <p>{description}</p>
              <ul className="tags" aria-label="Technologies">
                {tools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <div className="academic">
        <h3>Projets académiques</h3>
        <ul className="detail-list">
          {academicProjects.map(([name, description, tools, site, github]) => (
            <li key={name}>
              <strong>{name}</strong>
              <span>{description}<small>{tools}</small></span>
              <div className="academic-actions">
                {site && (
                  <a className="demo-link" href={site} target="_blank" rel="noopener noreferrer" aria-label={`Voir le projet ${name} (nouvel onglet)`}>
                    Voir le projet <FiArrowUpRight aria-hidden="true" />
                  </a>
                )}
                {github && <a href={github} aria-label={`Code source de ${name} sur GitHub`}>Code source</a>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
