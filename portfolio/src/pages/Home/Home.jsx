import { Link } from 'react-router-dom';
import { FiArrowDown, FiArrowUpRight, FiMapPin } from 'react-icons/fi';
import About from '../About/About';
import Contact from '../Contact/Contact';
import Projet from '../Projets/Projet';

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <h1 id="hero-title">Développeur<br /><em>full-stack.</em></h1>
          <p>Je suis Aryan Patel. Je conçois des applications web et des sites sur mesure, de l’interface aux API et jusqu’au déploiement.</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#projects-title">Voir mes projets <FiArrowDown aria-hidden="true" /></a>
            <Link className="button button--outline" to="/contact">Me contacter <FiArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="hero-graphic" aria-hidden="true">
          <div className="graphic-orbit graphic-orbit--first" />
          <div className="graphic-orbit graphic-orbit--second" />
          <div className="graphic-orbit graphic-orbit--third" />
          <span className="graphic-monogram">AP<span>.</span></span>
        </div>
        <div className="hero-meta">
          <span><span className="status-dot" /> En recherche d’alternance</span>
          <span><FiMapPin aria-hidden="true" /> Vincennes, Île-de-France</span>
        </div>
      </section>
      <Projet />
      <About />
      <Contact />
    </>
  );
}
