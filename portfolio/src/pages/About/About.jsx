const education = [
  ['2026', 'OpenClassrooms', 'Développeur d’application full-stack · RNCP niveau 6 (Bac +3)'],
  ['2025', 'OpenClassrooms', 'Intégrateur web · RNCP niveau 5 (Bac +2)'],
  ['2023', 'UFR ST · Besançon', 'L1 Informatique'],
  ['2022', 'Lycée Hector Berlioz', 'Baccalauréat général'],
];

const skills = [
  ['Front-end', 'HTML, CSS, Sass, JavaScript, React, Next.js, Tailwind CSS'],
  ['Back-end', 'PHP, Node.js, Express, MySQL, SQLite, API REST'],
  ['Outils et méthodes', 'Git, GitHub, TypeScript, responsive design, accessibilité, tests'],
];

export default function About({ standalone = false }) {
  const Heading = standalone ? 'h1' : 'h2';

  return (
    <section className={standalone ? 'section standalone' : 'section'} aria-labelledby="about-title">
      <div className="section-heading"><Heading id="about-title">Parcours & compétences</Heading></div>
      <div className="about-grid">
        <div>
          <h3>Formation</h3>
          <ol className="timeline">
            {education.map(([year, school, degree]) => (
              <li key={year}><time>{year}</time><div><strong>{school}</strong><p>{degree}</p></div></li>
            ))}
          </ol>
        </div>
        <div>
          <h3>Compétences</h3>
          <dl className="skills">
            {skills.map(([area, stack]) => (
              <div key={area}><dt>{area}</dt><dd>{stack}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
