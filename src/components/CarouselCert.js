import React, { useState } from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const CarouselCert = ({ certificados }) => {
  const { t } = useTranslation();
  const [selecionado, setSelecionado] = useState(null);

  const settings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    nextArrow: <SetaCustom direction="next" />,
    prevArrow: <SetaCustom direction="prev" />,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1, arrows: false, dots: true },
      },
    ],
  };

  return (
    <section id="certificados" className="section">
      <SectionHeader index="03" title={t("section.certificates")} />

      <div className="certs__meta mono">
        <span>{certificados.length} certificates</span>
        <span className="certs__meta-sep">·</span>
        <span>Java · Web · SQL</span>
      </div>

      <motion.div
        className="certs"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Slider {...settings}>
          {certificados.map((cert, index) => (
            <div key={index} className="certs__slide-wrap">
              <button
                type="button"
                className="certs__card"
                onClick={() => setSelecionado(cert)}
              >
                <div className="certs__image-wrap">
                  <img src={cert.image} alt={t(cert.tituloKey)} loading="lazy" />
                  <div className="certs__image-overlay">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 3h6v6" />
                      <path d="M10 14L21 3" />
                      <path d="M21 14v7H3V3h7" />
                    </svg>
                  </div>
                </div>
                <div className="certs__body">
                  <span className="certs__index mono">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4 className="certs__title">{t(cert.tituloKey)}</h4>
                </div>
              </button>
            </div>
          ))}
        </Slider>
      </motion.div>

      {selecionado && (
        <Modal onClose={() => setSelecionado(null)}>
          <img src={selecionado.image} alt={t(selecionado.tituloKey)} />
          <p className="modal__caption">{t(selecionado.tituloKey)}</p>
        </Modal>
      )}
    </section>
  );
};

const SetaCustom = ({ direction, onClick }) => (
  <button
    type="button"
    className={`certs__arrow certs__arrow--${direction}`}
    onClick={onClick}
    aria-label={direction === "next" ? "Next" : "Previous"}
  >
    {direction === "next" ? (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
    ) : (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
      </svg>
    )}
  </button>
);

const Modal = ({ children, onClose }) => {
  React.useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal" onClick={onClose}>
      <motion.div
        className="modal__content"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal__close" onClick={onClose} aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        {children}
      </motion.div>
    </div>
  );
};

const SectionHeader = ({ index, title }) => (
  <header className="section__header">
    <span className="section__index mono">{index}</span>
    <h2 className="section__title">{title}</h2>
    <span className="section__rule" aria-hidden />
  </header>
);

export default CarouselCert;
