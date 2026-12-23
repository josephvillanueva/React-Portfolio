/* eslint-disable jsx-a11y/anchor-is-valid */
import React from "react";
import "./footer.css";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";

const LINKS = [
  ["Home", "#"],
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Services", "#services"],
  ["UX case studies", "#case-studies"],
  ["Portfolio", "#portfolio"],
  ["References", "#testimonials"],
  ["Contact", "#contact"],
];

const Footer = () => {
  return (
    <footer>
      <div className="footer_inner">
        <div className="footer_top">
          <a href="#" className="footer_logo">
            Joseph Gabriel G. Villanueva
          </a>
          {/* Not a <nav>: nav.css styles that element as the floating menu. */}
          <div role="navigation" aria-label="Footer">
            <ul className="permalinks">
              {LINKS.map(([label, href]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer_bottom">
          <small>&copy; Joseph Villanueva. All rights reserved</small>
          <div className="footer_socials">
            <a href="https://www.facebook.com/bracezz" target="_blank" rel="noreferrer" aria-label="Facebook">
              <FaFacebook />
            </a>
            <a href="https://github.com/josephvillanueva" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/josephgabrielgvillanueva/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
