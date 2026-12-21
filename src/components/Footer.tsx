import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { useLanguage } from "../i18n/useLanguage";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="newsletter">
        <div className="container">
          <div className="newsletter-block">
            <div className="newsletter-text">
              <h3>{t("footer.ctaTitle")}</h3>
              <p>{t("footer.ctaText")}</p>
            </div>

            <Link to="/activities" className="btn btn-light">
              {t("common.exploreActivities")}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="footer-main bg-footer">
        <div className="container footer-grid">
          <div className="footer-col footer-about">
            <Link to="/" className="footer-brand" aria-label="SSTIA">
              <img src={logo} alt="" className="footer-logo" />
              <span>SSTIA</span>
            </Link>

            <p>{t("footer.about")}</p>
            <p className="footer-full-name">{t("brand.full")}</p>
          </div>

          <div className="footer-col">
            <h4>{t("footer.explore")}</h4>
            <ul className="footer-links">
              <li>
                <Link to="/#home">{t("nav.home")}</Link>
              </li>
              <li>
                <Link to="/activities">{t("nav.activities")}</Link>
              </li>
              <li>
                <Link to="/research">{t("nav.research")}</Link>
              </li>
              <li>
                <Link to="/merchandise">{t("nav.merchandise")}</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t("footer.activities")}</h4>
            <ul className="footer-links">
              <li>
                <Link to="/activities/workshops">{t("nav.workshops")}</Link>
              </li>
              <li>
                <Link to="/activities/events">{t("nav.events")}</Link>
              </li>
              <li>
                <Link to="/activities/gc-science">{t("nav.gcScience")}</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t("footer.departments")}</h4>
            <ul className="footer-links">
              <li>
                <Link to="/departments/competition">{t("department.competition")}</Link>
              </li>
              <li>
                <Link to="/departments/projects">{t("department.projects")}</Link>
              </li>
              <li>
                <Link to="/departments/publicity">{t("department.publicity")}</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>{t("footer.copyright", { year })}</p>
          <button
            type="button"
            className="footer-top-link"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            {t("footer.backTop")}
          </button>
        </div>
      </div>
    </footer>
  );
}
