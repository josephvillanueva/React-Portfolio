import { Link } from "react-router-dom";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import { useEggs } from "../eggs/useEggs";

export default function SiteFooter() {
  const { found, total } = useEggs();
  return (
    <footer className="site_footer">
      <div className="wrap site_footer-row">
        <div>
          <p className="site_footer-lead">Something annoying you too? Maybe I can make an app for it.</p>
          <Link to="/contact" className="btn btn-primary">Message me</Link>
        </div>
        <div className="site_footer-links">
          <a href="https://www.linkedin.com/in/josephgabrielgvillanueva/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin aria-hidden="true" /></a>
          <a href="https://github.com/josephvillanueva" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub aria-hidden="true" /></a>
          <a href="https://www.facebook.com/bracezz" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebook aria-hidden="true" /></a>
        </div>
      </div>
      <div className="wrap site_footer-end">
        <small>&copy; Joseph Villanueva. All rights reserved</small>
        <small>
          {found === total
            ? "You found all of them. Nice."
            : found
              ? `Mascots found: ${found} of ${total}. May kulang pa.`
              : (
                  <>
                    <span className="only-keys">Psst: type a product&apos;s name anywhere on this site.</span>
                    <span className="only-touch">Psst: tap the mascot on a product page.</span>
                  </>
                )}
        </small>
      </div>
    </footer>
  );
}
