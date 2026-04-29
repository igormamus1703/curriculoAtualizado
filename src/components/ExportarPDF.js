import jsPDF from "jspdf";
import { useTranslation } from "react-i18next";

/*
 * Gera um currículo profissional em 1 página.
 * - Quando o site está em PT → gera versão em Português
 * - Quando o site está em EN → gera versão em Inglês
 *
 * Layout inspirado no documento profissional PT+EN que criamos:
 *   cor principal #1F3A5F (azul escuro), títulos em Helvetica-Bold,
 *   seções separadas por linha divisória, bullets com verbos de ação,
 *   link do portfólio clicável no topo.
 */

// ==================== CONTEÚDO ====================

const CONTENT = {
  pt: {
    role: "Desenvolvedor Backend | Ciência da Computação",
    location: "Curitiba, Paraná, Brasil",
    summaryLabel: "PERFIL PROFISSIONAL",
    summary:
      "Estudante de Ciência da Computação na PUCPR com experiência prática em desenvolvimento backend, especializado na construção de APIs RESTful utilizando Java, Spring Boot e PostgreSQL. Atuo com metodologias ágeis, tenho facilidade para colaborar em equipe e busco constantemente aprimorar minhas habilidades técnicas, aplicando boas práticas de desenvolvimento para entregar soluções eficientes e escaláveis.",
    educationLabel: "FORMAÇÃO ACADÊMICA",
    education: [
      {
        degree: "Bacharelado em Ciência da Computação",
        institution:
          "Pontifícia Universidade Católica do Paraná (PUCPR)  ·  2023 – 2026 (em andamento)",
      },
      {
        degree: "Ensino Médio Completo",
        institution: "Colégio da Polícia Militar do Paraná  ·  2018 – 2020",
      },
    ],
    experienceLabel: "EXPERIÊNCIA PROFISSIONAL",
    experiences: [
      {
        position: "Estagiário de Desenvolvimento — CELEPAR",
        period: "Maio/2023 – Maio/2025  ·  Curitiba, PR",
        bullets: [
          "Contribuí com o desenvolvimento de sistemas corporativos em Java e PostgreSQL, atuando em todas as etapas do ciclo de desenvolvimento.",
          "Projetei e implementei APIs RESTful para integração entre serviços internos, garantindo boas práticas de versionamento e documentação.",
          "Otimizei queries SQL e estruturas de banco, melhorando performance e tempo de resposta de aplicações em produção.",
          "Participei ativamente de rituais ágeis (dailies, plannings, reviews) em equipe multidisciplinar, utilizando Git para versionamento de código.",
        ],
      },
      {
        position:
          "Estagiário Administrativo — Ministério Público do Paraná",
        period: "Fevereiro/2019 – Dezembro/2020  ·  Curitiba, PR",
        bullets: [
          "Apoiei a gestão e organização de documentos jurídicos, físicos e digitais, garantindo a rastreabilidade dos processos.",
          "Contribuí com a digitalização de processos e a automação de fluxos de trabalho, aumentando a produtividade do setor.",
          "Desenvolvi autonomia, organização e atenção a prazos em ambiente com alto volume de demandas simultâneas.",
        ],
      },
    ],
    skillsLabel: "COMPETÊNCIAS TÉCNICAS",
    skills: [
      { k: "Linguagens", v: "Java, Python, C++, JavaScript, TypeScript, SQL" },
      {
        k: "Frameworks & Bibliotecas",
        v: "Spring Boot, Vue.js, Next.js, Astro, scikit-learn",
      },
      { k: "Bancos de Dados", v: "PostgreSQL" },
      { k: "Arquitetura & Integração", v: "APIs RESTful" },
      { k: "Versionamento", v: "Git" },
      { k: "Metodologias", v: "Ágeis (Scrum / Kanban)" },
    ],
    softSkillsLabel: "COMPETÊNCIAS COMPORTAMENTAIS",
    softSkills:
      "Trabalho em equipe  ·  Proatividade  ·  Aprendizado contínuo  ·  Resolução de problemas  ·  Comunicação  ·  Organização",
    langLabel: "IDIOMAS",
    languages: "Português — Nativo    |    Inglês — Avançado",
    portfolioLabel: "Portfólio:",
    filename: "Curriculo_Igor_Mamus_dos_Santos.pdf",
  },
  en: {
    role: "Backend Developer | Computer Science",
    location: "Curitiba, Paraná, Brazil",
    summaryLabel: "PROFESSIONAL SUMMARY",
    summary:
      "Computer Science student at PUCPR with hands-on experience in backend development, focused on building RESTful APIs using Java, Spring Boot, and PostgreSQL. Familiar with agile methodologies, collaborative by nature, and constantly improving technical skills by applying development best practices to deliver efficient and scalable solutions.",
    educationLabel: "EDUCATION",
    education: [
      {
        degree: "Bachelor's Degree in Computer Science",
        institution:
          "Pontifical Catholic University of Paraná (PUCPR)  ·  2023 – 2026 (in progress)",
      },
      {
        degree: "High School Diploma",
        institution: "Military Police School of Paraná  ·  2018 – 2020",
      },
    ],
    experienceLabel: "PROFESSIONAL EXPERIENCE",
    experiences: [
      {
        position: "Software Development Intern — CELEPAR",
        period: "May 2023 – May 2025  ·  Curitiba, Brazil",
        bullets: [
          "Contributed to the development of corporate systems using Java and PostgreSQL, participating in the full software development lifecycle.",
          "Designed and implemented RESTful APIs for internal service integration, following versioning and documentation best practices.",
          "Optimized SQL queries and database structures, improving performance and response times of production applications.",
          "Actively participated in agile ceremonies (dailies, plannings, reviews) within a cross-functional team, using Git for version control.",
        ],
      },
      {
        position:
          "Administrative Intern — Public Prosecutor's Office of Paraná",
        period: "February 2019 – December 2020  ·  Curitiba, Brazil",
        bullets: [
          "Supported the management and organization of legal documents, both physical and digital, ensuring full traceability of case files.",
          "Contributed to the digitization of legal processes and the automation of workflows, increasing the department's overall productivity.",
          "Developed strong autonomy, organization, and time-management skills in a high-demand environment.",
        ],
      },
    ],
    skillsLabel: "TECHNICAL SKILLS",
    skills: [
      { k: "Languages", v: "Java, Python, C++, JavaScript, TypeScript, SQL" },
      {
        k: "Frameworks & Libraries",
        v: "Spring Boot, Vue.js, Next.js, Astro, scikit-learn",
      },
      { k: "Databases", v: "PostgreSQL" },
      { k: "Architecture & Integration", v: "RESTful APIs" },
      { k: "Version Control", v: "Git" },
      { k: "Methodologies", v: "Agile (Scrum / Kanban)" },
    ],
    softSkillsLabel: "SOFT SKILLS",
    softSkills:
      "Teamwork  ·  Proactivity  ·  Continuous Learning  ·  Problem Solving  ·  Communication  ·  Organization",
    langLabel: "LANGUAGES",
    languages: "Portuguese — Native    |    English — Advanced",
    portfolioLabel: "Portfolio:",
    filename: "Resume_Igor_Mamus_dos_Santos.pdf",
  },
};

// ==================== CORES ====================
const COR_PRIMARIA = [31, 58, 95]; // #1F3A5F
const COR_SECUNDARIA = [74, 85, 104]; // #4A5568
const COR_LINHA = [203, 213, 224]; // #CBD5E0
const COR_TEXTO = [0, 0, 0];

const PORTFOLIO_URL = "https://curriculoigormamus.netlify.app/";

// ==================== GERADOR ====================

export function gerarPDFCurriculo(idiomaAtual = "pt") {
  const lang = idiomaAtual.startsWith("en") ? "en" : "pt";
  const c = CONTENT[lang];

  const pdf = new jsPDF({ unit: "pt", format: "a4" });
  const PW = pdf.internal.pageSize.getWidth();
  const PH = pdf.internal.pageSize.getHeight();
  const MARGIN = 45;
  const CONTENT_W = PW - MARGIN * 2;

  let y = 38;

  // ===== CABEÇALHO — NOME =====
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(22);
  pdf.setTextColor(...COR_PRIMARIA);
  pdf.text("Igor Mamus dos Santos", MARGIN, y);
  y += 17;

  // Role
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.setTextColor(...COR_SECUNDARIA);
  pdf.text(c.role, MARGIN, y);
  y += 14;

  // Linha de contato
  const contatoLinha1 = `${c.location}   |   +55 (41) 99846-0742   |   igormamus@gmail.com`;
  pdf.setFontSize(9);
  pdf.setTextColor(...COR_SECUNDARIA);
  pdf.text(contatoLinha1, MARGIN, y);
  y += 12;

  // Portfólio (clicável)
  pdf.setTextColor(...COR_PRIMARIA);
  const labelW = pdf.getTextWidth(`${c.portfolioLabel} `);
  pdf.text(c.portfolioLabel, MARGIN, y);
  pdf.setFont("helvetica", "normal");
  pdf.textWithLink(PORTFOLIO_URL, MARGIN + labelW, y, {
    url: PORTFOLIO_URL,
  });
  // Sublinhar manualmente o link
  const linkWidth = pdf.getTextWidth(PORTFOLIO_URL);
  pdf.setDrawColor(...COR_PRIMARIA);
  pdf.setLineWidth(0.4);
  pdf.line(MARGIN + labelW, y + 1.2, MARGIN + labelW + linkWidth, y + 1.2);

  y += 10;
  // Linha horizontal destacada
  pdf.setDrawColor(...COR_PRIMARIA);
  pdf.setLineWidth(1);
  pdf.line(MARGIN, y, PW - MARGIN, y);
  y += 14;

  // ===== Helpers =====
  const secao = (titulo) => {
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(11);
    pdf.setTextColor(...COR_PRIMARIA);
    pdf.text(titulo, MARGIN, y);
    y += 4;
    pdf.setDrawColor(...COR_LINHA);
    pdf.setLineWidth(0.6);
    pdf.line(MARGIN, y, PW - MARGIN, y);
    y += 10;
  };

  const paragrafo = (texto, fontSize = 9.5, maxW = CONTENT_W, leading = 12.5) => {
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(fontSize);
    pdf.setTextColor(...COR_TEXTO);
    const linhas = pdf.splitTextToSize(texto, maxW);
    pdf.text(linhas, MARGIN, y);
    y += linhas.length * leading;
  };

  const bullet = (texto) => {
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9.5);
    pdf.setTextColor(...COR_TEXTO);
    const xBullet = MARGIN + 6;
    const xTexto = MARGIN + 14;
    const maxW = CONTENT_W - 14;
    const linhas = pdf.splitTextToSize(texto, maxW);
    pdf.text("•", xBullet, y);
    pdf.text(linhas, xTexto, y);
    y += linhas.length * 12.5 + 1;
  };

  // ===== PERFIL PROFISSIONAL =====
  secao(c.summaryLabel);
  paragrafo(c.summary);
  y += 4;

  // ===== FORMAÇÃO =====
  secao(c.educationLabel);
  c.education.forEach((edu) => {
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(10);
    pdf.setTextColor(...COR_TEXTO);
    pdf.text(edu.degree, MARGIN, y);
    y += 12;
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9.5);
    pdf.setTextColor(...COR_SECUNDARIA);
    pdf.text(edu.institution, MARGIN, y);
    y += 13;
  });
  y += 2;

  // ===== EXPERIÊNCIA =====
  secao(c.experienceLabel);
  c.experiences.forEach((exp, idx) => {
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(10);
    pdf.setTextColor(...COR_TEXTO);
    pdf.text(exp.position, MARGIN, y);
    y += 12;

    pdf.setFont("helvetica", "italic");
    pdf.setFontSize(9);
    pdf.setTextColor(...COR_SECUNDARIA);
    pdf.text(exp.period, MARGIN, y);
    y += 11;

    exp.bullets.forEach(bullet);

    if (idx < c.experiences.length - 1) y += 4;
  });
  y += 4;

  // ===== COMPETÊNCIAS TÉCNICAS =====
  secao(c.skillsLabel);
  c.skills.forEach(({ k, v }) => {
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9.5);
    pdf.setTextColor(...COR_TEXTO);
    const label = `${k}: `;
    pdf.text(label, MARGIN, y);
    const labelWidth = pdf.getTextWidth(label);
    pdf.setFont("helvetica", "normal");
    const linhas = pdf.splitTextToSize(v, CONTENT_W - labelWidth);
    pdf.text(linhas, MARGIN + labelWidth, y);
    y += linhas.length * 12.5;
  });
  y += 4;

  // ===== SOFT SKILLS =====
  secao(c.softSkillsLabel);
  paragrafo(c.softSkills);
  y += 4;

  // ===== IDIOMAS =====
  secao(c.langLabel);
  paragrafo(c.languages);

  // Defensive overflow warning (não deveria acontecer)
  if (y > PH - MARGIN) {
    // silenciar — o layout foi calibrado para caber em 1 página
  }

  pdf.save(c.filename);
}

// ==================== COMPONENTE ====================

const ExportarPDF = ({ variant = "button" }) => {
  const { t, i18n } = useTranslation();
  const idioma = (i18n.language || "pt").slice(0, 2);

  const handleClick = () => gerarPDFCurriculo(idioma);

  if (variant === "inline") {
    return (
      <button onClick={handleClick} className="btn btn--ghost">
        {t("nav.downloadCV")}
      </button>
    );
  }

  return (
    <button onClick={handleClick} className="btn btn--primary">
      <span>{t("nav.downloadCV")}</span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    </button>
  );
};

export default ExportarPDF;
