import React, { useEffect, useState } from "react";
import "./App.css";
import "./i18n";
import { useTranslation } from "react-i18next";

import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import SocialLinks from "./components/SocialLinks";
import Experiencia from "./components/Experiencia";
import Habilidades from "./components/Habilidades";
import CarouselCert from "./components/CarouselCert";
import Footer from "./components/Footer";
import { gerarPDFCurriculo } from "./components/ExportarPDF";

// Lista de certificados — chaves mapeadas para o i18n
const certificados = Array.from({ length: 15 }, (_, i) => ({
  image: require(`./assets/certificado${i + 1}_page-0001.jpg`),
  tituloKey: `certTitles.title${i + 1}`,
}));

const socialLinks = [
  {
    name: "LinkedIn",
    display: "in/igor-mamus",
    url: "https://linkedin.com/in/igor-mamus-0a0126199",
  },
  {
    name: "GitHub",
    display: "@igormamus1703",
    url: "https://github.com/igormamus1703",
  },
  {
    name: "Email",
    display: "igormamus@gmail.com",
    url: "mailto:igormamus@gmail.com",
  },
  {
    name: "Phone",
    display: "+55 (41) 99846-0742",
    url: "tel:+5541998460742",
  },
];

function App() {
  const { i18n } = useTranslation();
  const [tema, setTema] = useState(() => {
    const salvo = localStorage.getItem("tema");
    if (salvo) return salvo;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", tema);
    localStorage.setItem("tema", tema);
  }, [tema]);

  const toggleTema = () => setTema((t) => (t === "light" ? "dark" : "light"));

  const downloadPDF = () => {
    const idiomaAtual = (i18n.language || "pt").slice(0, 2);
    gerarPDFCurriculo(idiomaAtual);
  };

  return (
    <div className="app">
      <NavBar
        tema={tema}
        onToggleTema={toggleTema}
        onDownloadPDF={downloadPDF}
      />
      <main>
        <Hero onDownloadPDF={downloadPDF} />
        <div className="container">
          <SocialLinks links={socialLinks} />
          <Experiencia />
          <Habilidades />
          <CarouselCert certificados={certificados} />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
