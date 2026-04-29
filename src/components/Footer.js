import React from "react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__mark">IM</span>
          <div>
            <p className="footer__name">Igor Mamus dos Santos</p>
            <p className="footer__role mono">Backend · PUCPR · Curitiba</p>
          </div>
        </div>
        <div className="footer__meta">
          <p className="mono">© {year}  ·  {t("footer.rights")}</p>
          <p className="mono footer__dim">{t("footer.builtWith")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
