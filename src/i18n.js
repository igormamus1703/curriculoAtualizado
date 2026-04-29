import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const recursos = {
  en: {
    translation: {
      nav: {
        profile: "Profile",
        experience: "Experience",
        skills: "Skills",
        certificates: "Certificates",
        downloadCV: "Download CV",
      },
      hero: {
        eyebrow: "Portfolio",
        roleLine1: "Backend",
        roleLine2: "Developer.",
        subtitle: "Computer Science · PUCPR",
        description:
          "Computer Science student at PUCPR with hands-on experience in backend development, focused on building RESTful APIs with Java, Spring Boot, and PostgreSQL. I work well in teams, apply development best practices, and am always eager to learn.",
        contact: "Get in touch",
        viewWork: "Scroll to work",
      },
      section: {
        profile: "Professional Profile",
        experience: "Professional Experience",
        skills: "Technical Skills",
        social: "Connect",
        certificates: "Certifications",
        toggleTheme: "Toggle theme",
      },
      skillsCategory: {
        languages: "Languages",
        frameworks: "Frameworks & Libraries",
        databases: "Databases",
        tools: "Tools & Others",
      },
      experiences: [
        {
          position: "Software Development Intern",
          company: "CELEPAR",
          period: "May 2023 — May 2025",
          location: "Curitiba, Brazil",
          description:
            "Contributed to the development of corporate systems using Java and PostgreSQL, participating in the full software lifecycle. Designed and implemented RESTful APIs for internal integration, optimized SQL queries that improved production response times, and actively participated in agile ceremonies using Git.",
        },
        {
          position: "Administrative Intern",
          company: "Public Prosecutor's Office of Paraná",
          period: "Feb 2019 — Dec 2020",
          location: "Curitiba, Brazil",
          description:
            "Supported the management and organization of legal documents, both physical and digital, ensuring full traceability of case files. Contributed to the digitization of legal processes and the automation of workflows, developing strong autonomy and time-management skills in a high-demand environment.",
        },
      ],
      education: {
        degree1: "Bachelor's Degree in Computer Science",
        institution1:
          "Pontifical Catholic University of Paraná (PUCPR) · 2023 – 2026 (in progress)",
        degree2: "High School Diploma",
        institution2: "Military Police School of Paraná · 2018 – 2020",
      },
      languages: {
        portuguese: "Portuguese — Native",
        english: "English — Advanced",
      },
      footer: {
        builtWith: "Built with React · Designed with intention",
        rights: "All rights reserved",
      },
      certTitles: {
        title1: "Java: Applying Object-Oriented Programming",
        title2: "Java and JDBC: Working with a Database",
        title3: "Java OOP: Understanding Object-Oriented Programming",
        title4:
          "JavaScript and HTML: Develop a Game and Practice Programming Logic",
        title5: "JavaScript: Programming in the Web Language",
        title6: "JavaSE 7 Programmer I Certification",
        title7: "JavaSE 7 Programmer I: Creating and Using Arrays",
        title8: "JavaSE 7 Programmer I: Loops",
        title9: "JavaSE 7 Programmer I: Encapsulation Methods",
        title10: "JavaSE 7 Programmer I: Operators",
        title11: "JavaSE 7 Programmer I: Class Relationships",
        title12: "JavaSE 7 Programmer I: Data Types",
        title13: "Java Servlet: Java Web Programming",
        title14: "Persistence with JPA: Hibernate",
        title15: "PostgreSQL",
      },
    },
  },
  pt: {
    translation: {
      nav: {
        profile: "Perfil",
        experience: "Experiência",
        skills: "Habilidades",
        certificates: "Certificados",
        downloadCV: "Baixar CV",
      },
      hero: {
        eyebrow: "Portfólio",
        roleLine1: "Desenvolvedor",
        roleLine2: "Backend.",
        subtitle: "Ciência da Computação · PUCPR",
        description:
          "Estudante de Ciência da Computação na PUCPR com experiência prática em desenvolvimento backend, focado na construção de APIs RESTful com Java, Spring Boot e PostgreSQL. Trabalho bem em equipe, aplico boas práticas de desenvolvimento e estou sempre em busca de aprender.",
        contact: "Entre em contato",
        viewWork: "Ver trabalhos",
      },
      section: {
        profile: "Perfil Profissional",
        experience: "Experiência Profissional",
        skills: "Habilidades Técnicas",
        social: "Conecte-se",
        certificates: "Certificados",
        toggleTheme: "Alternar tema",
      },
      skillsCategory: {
        languages: "Linguagens",
        frameworks: "Frameworks & Bibliotecas",
        databases: "Bancos de Dados",
        tools: "Ferramentas & Outros",
      },
      experiences: [
        {
          position: "Estagiário de Desenvolvimento",
          company: "CELEPAR",
          period: "Maio/2023 — Maio/2025",
          location: "Curitiba, PR",
          description:
            "Contribuí com o desenvolvimento de sistemas corporativos em Java e PostgreSQL, atuando em todas as etapas do ciclo de desenvolvimento. Projetei e implementei APIs RESTful para integração entre serviços internos, otimizei queries SQL melhorando o tempo de resposta em produção e participei ativamente de rituais ágeis utilizando Git.",
        },
        {
          position: "Estagiário Administrativo",
          company: "Ministério Público do Paraná",
          period: "Fev/2019 — Dez/2020",
          location: "Curitiba, PR",
          description:
            "Apoiei a gestão e organização de documentos jurídicos, físicos e digitais, garantindo a rastreabilidade dos processos. Contribuí com a digitalização de processos e automação de fluxos de trabalho, desenvolvendo autonomia e organização em ambiente de alta demanda.",
        },
      ],
      education: {
        degree1: "Bacharelado em Ciência da Computação",
        institution1:
          "Pontifícia Universidade Católica do Paraná (PUCPR) · 2023 – 2026 (em andamento)",
        degree2: "Ensino Médio Completo",
        institution2: "Colégio da Polícia Militar do Paraná · 2018 – 2020",
      },
      languages: {
        portuguese: "Português — Nativo",
        english: "Inglês — Avançado",
      },
      footer: {
        builtWith: "Feito com React · Projetado com intenção",
        rights: "Todos os direitos reservados",
      },
      certTitles: {
        title1: "Java: Aplicando a Orientação a Objetos",
        title2: "Java e JDBC: Trabalhando com um Banco de Dados",
        title3: "Java OO: Entendendo a Orientação a Objetos",
        title4:
          "JavaScript e HTML: Desenvolva um Jogo e Pratique Lógica de Programação",
        title5: "JavaScript: Programando na Linguagem Web",
        title6: "Certificação JavaSE 7 Programmer I",
        title7: "Certificação JavaSE 7 Programmer I: Criando e Usando Arrays",
        title8: "Certificação JavaSE 7 Programmer I: Laços",
        title9:
          "Certificação JavaSE 7 Programmer I: Métodos de Encapsulamento",
        title10: "Certificação JavaSE 7 Programmer I: Operadores",
        title11: "Certificação JavaSE 7 Programmer I: Relações entre Classes",
        title12: "Certificação JavaSE 7 Programmer I: Tipos de Dados",
        title13: "Java Servlet: Programação Web Java",
        title14: "Persistência com JPA: Hibernate",
        title15: "PostgreSQL",
      },
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: recursos,
    fallbackLng: "pt",
    interpolation: { escapeValue: false },
  });

export default i18n;
