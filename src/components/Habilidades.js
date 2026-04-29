import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const habilidadesGrupos = [
  {
    key: "languages",
    items: ["Java", "Python", "C++", "JavaScript", "TypeScript", "SQL"],
  },
  {
    key: "frameworks",
    items: [
      "Spring Boot",
      "Quarkus",
      "Jakarta EE",
      "JPA / Hibernate",
      "Vue.js",
      "Next.js",
      "Astro",
      "scikit-learn",
      "Node.js",
    ],
  },
  {
    key: "databases",
    items: ["PostgreSQL"],
  },
  {
    key: "tools",
    items: [
      "Git",
      "Docker",
      "Linux",
      "REST APIs",
      "Design Patterns",
      "Agile / Scrum",
    ],
  },
];

const Habilidades = () => {
  const { t } = useTranslation();

  return (
    <section id="habilidades" className="section">
      <SectionHeader index="02" title={t("section.skills")} />

      <div className="skills">
        {habilidadesGrupos.map((grupo, idx) => (
          <motion.div
            key={grupo.key}
            className="skills__group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
          >
            <h3 className="skills__group-title mono">
              <span className="skills__group-number">
                0{idx + 1}
              </span>
              {t(`skillsCategory.${grupo.key}`)}
            </h3>
            <ul className="skills__list">
              {grupo.items.map((item) => (
                <li key={item} className="skills__chip">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className="languages">
        <span className="mono languages__label">Languages</span>
        <span className="languages__item">{t("languages.portuguese")}</span>
        <span className="languages__sep">/</span>
        <span className="languages__item">{t("languages.english")}</span>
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

export default Habilidades;
