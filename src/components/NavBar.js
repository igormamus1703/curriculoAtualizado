import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const NavBar = ({ tema, onToggleTema, onDownloadPDF }) => {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const trocarIdioma = (idioma) => i18n.changeLanguage(idioma);
  const idiomaAtual = (i18n.language || "pt").slice(0, 2);

  const navItems = [
    { href: "#perfil", label: t("nav.profile") },
    { href: "#experiencia", label: t("nav.experience") },
    { href: "#habilidades", label: t("nav.skills") },
    { href: "#certificados", label: t("nav.certificates") },
  ];

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner">
        <a href="#top" className="navbar__logo" aria-label="Igor Mamus">
          <span className="navbar__logo-mark">IM</span>
          <span className="navbar__logo-dot" />
        </a>

        <ul className="navbar__links">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <div className="navbar__langs" role="group" aria-label="Language">
            <button
              className={`navbar__lang ${
                idiomaAtual === "pt" ? "is-active" : ""
              }`}
              onClick={() => trocarIdioma("pt")}
              aria-pressed={idiomaAtual === "pt"}
            >
              PT
            </button>
            <span className="navbar__lang-sep">/</span>
            <button
              className={`navbar__lang ${
                idiomaAtual === "en" ? "is-active" : ""
              }`}
              onClick={() => trocarIdioma("en")}
              aria-pressed={idiomaAtual === "en"}
            >
              EN
            </button>
          </div>

          <button
            className="navbar__theme"
            onClick={onToggleTema}
            aria-label={t("section.toggleTheme")}
            title={t("section.toggleTheme")}
          >
            {tema === "light" ? (
              /* Moon */
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              /* Sun */
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            )}
          </button>

          <button className="navbar__cta" onClick={onDownloadPDF}>
            <span>{t("nav.downloadCV")}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
