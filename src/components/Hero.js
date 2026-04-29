import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import fotoPerfil from "../assets/fotoTerno.jpeg";

const Hero = ({ onDownloadPDF }) => {
  const { t } = useTranslation();

  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <section id="top" className="hero">
      <div className="hero__grid">
        <div className="hero__text">
          <motion.div
            className="hero__eyebrow"
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            <span className="hero__dot" />
            <span>{t("hero.eyebrow")} · 2026</span>
          </motion.div>

          <motion.h1
            className="hero__title"
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span>{t("hero.roleLine1")}</span>
            <span className="hero__title-italic">
              {t("hero.roleLine2")}
            </span>
          </motion.h1>

          <motion.p
            className="hero__subtitle"
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span className="hero__subtitle-label">Igor Mamus dos Santos</span>
            <span className="hero__subtitle-sep">—</span>
            <span>{t("hero.subtitle")}</span>
          </motion.p>

          <motion.p
            className="hero__desc"
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            {t("hero.description")}
          </motion.p>

          <motion.div
            className="hero__actions"
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <button className="btn btn--primary" onClick={onDownloadPDF}>
              <span>{t("nav.downloadCV")}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </button>
            <a className="btn btn--ghost" href="mailto:igormamus@gmail.com">
              <span>{t("hero.contact")}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero__media"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <div className="hero__photo-frame">
            <img src={fotoPerfil} alt="Igor Mamus dos Santos" />
            <div className="hero__photo-tag">
              <span className="hero__photo-tag-dot" />
              <span>Open to work</span>
            </div>
          </div>
          <div className="hero__photo-meta">
            <span className="mono">location</span>
            <span>Curitiba · BR</span>
          </div>
        </motion.div>
      </div>

      <div className="hero__scroll" aria-hidden>
        <span className="mono">{t("hero.viewWork")}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <polyline points="19 12 12 19 5 12" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
