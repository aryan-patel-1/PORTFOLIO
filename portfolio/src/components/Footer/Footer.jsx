import { FiArrowUpRight } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="shell site-footer">
      <span>Aryan Patel · Vincennes (94)</span>
      <div className="footer-links">
        <a href="https://github.com/aryan-patel-1">GitHub <FiArrowUpRight aria-hidden="true" /></a>
        <a href="https://www.linkedin.com/in/aryan-patel-a10479374/">LinkedIn <FiArrowUpRight aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
