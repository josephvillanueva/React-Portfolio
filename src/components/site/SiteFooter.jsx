import { Link } from "react-router-dom";
import { PiFacebookLogoFill, PiGithubLogoFill, PiLinkedinLogoFill } from "react-icons/pi";
import { useEggs } from "../eggs/useEggs";
import Mascot from "../mascot/Mascot";

export default function SiteFooter() {
  const { found, total } = useEggs();
  return (
    <footer className="site_footer">
      <div className="wrap site_footer-row">
        <Mascot of="tambayan" mood={found === total ? "cheer" : "thinking"} hover="cheer" size="7rem" className="site_footer-mascot" />
        <div>
          <p className="site_footer-lead">Have a problem but not sure what to build? Let&apos;s figure it out</p>
          <Link to="/contact" className="btn btn-primary">Message me</Link>
        </div>
        <div className="site_footer-links">
          <a href="https://www.linkedin.com/in/josephgabrielgvillanueva/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><PiLinkedinLogoFill aria-hidden="true" /></a>
          <a href="https://github.com/josephvillanueva" target="_blank" rel="noreferrer" aria-label="GitHub"><PiGithubLogoFill aria-hidden="true" /></a>
          <a href="https://www.facebook.com/bracezz" target="_blank" rel="noreferrer" aria-label="Facebook"><PiFacebookLogoFill aria-hidden="true" /></a>
        </div>
      </div>
      <div className="wrap site_footer-end">
        <small>&copy; Joseph Villanueva. All rights reserved</small>
        <small>
          {found === total
            ? "You found all of them, nice"
            : found
              ? `Mascots found: ${found} of ${total}. may kulang pa`
              : (
                  <>
                    <span className="only-keys">Psst: type a product&apos;s name anywhere on this site</span>
                    <span className="only-touch">Psst: tap the mascot on a product page</span>
                  </>
                )}
        </small>
      </div>
    </footer>
  );
}
