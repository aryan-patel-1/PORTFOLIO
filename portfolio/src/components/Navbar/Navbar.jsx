import { Link, NavLink } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';

export default function Navbar() {
  return (
    <header className="shell site-header">
      <Link to="/" className="brand" aria-label="Aryan Patel, accueil"><span>AP</span> Aryan Patel</Link>
      <nav aria-label="Navigation principale">
        <NavLink to="/projets">Projets</NavLink>
        <NavLink to="/a-propos">À propos</NavLink>
        <NavLink to="/contact">Contact <FiArrowUpRight aria-hidden="true" /></NavLink>
      </nav>
    </header>
  );
}
