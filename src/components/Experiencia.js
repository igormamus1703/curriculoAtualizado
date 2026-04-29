import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const Experiencia = () => {
  const { t } = useTranslation();
  const experiencias = t("experiences", { returnObjects: true });

  return (
    <section id="experiencia" className="section">
      <SectionHeader
        index="01"
        title={t("section.experience")}
      />

      <div className="timeline">
        {experiencias.map((exp, idx) => (
          <motion.article
            key={idx}
            className="timeline__item"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
          >
            <div className="timeline__rail">
              <span className="timeline__dot" />
              <span className="timeline__line" />
            </div>
            <div className="timeline__content">
              <div className="timeline__meta mono">
                <span>{exp.period}</span>
                <span className="timeline__meta-sep">·</span>
                <span>{exp.location}</span>
              </div>
              <h3 className="timeline__position">{exp.position}</h3>
              <p className="timeline__company">{exp.company}</p>
              <p className="timeline__desc">{exp.description}</p>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="education">
        <h3 className="education__title mono">Education</h3>
        <div className="education__list">
          <div className="education__item">
            <p className="education__degree">{t("education.degree1")}</p>
            <p className="education__inst">{t("education.institution1")}</p>
          </div>
          <div className="education__item">
            <p className="education__degree">{t("education.degree2")}</p>
            <p className="education__inst">{t("education.institution2")}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const SectionHeader = ({ index, title }) => (
  <header className="section__header">
    <span className="section__index mono">{index}</span>
    <h2 className="section__title">{title}</h2>
    <span className="section__rule" aria-hidden />
  </header>
);

export default Experiencia;
