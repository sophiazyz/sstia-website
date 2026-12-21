import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import type { Lang } from "../i18n/localized";
import { useLanguage } from "../i18n/useLanguage";

interface LangSwitchProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
  label: string;
}

function LangSwitch({ lang, setLang, label }: LangSwitchProps) {
  return (
    <div className="lang-switch" role="group" aria-label={label}>
      <button
        type="button"
        className={lang === "en" ? "is-active" : ""}
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
      >
        EN
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        className={lang === "zh" ? "is-active" : ""}
        aria-pressed={lang === "zh"}
        onClick={() => setLang("zh")}
      >
        中文
      </button>
    </div>
  );
}

interface NavTargetProps {
  id: string;
  isHome: boolean;
  className?: string;
  children: ReactNode;
}

/** In-page anchor on the home page, route + hash from every other page. */
function NavTarget({ id, isHome, className, children }: NavTargetProps) {
  if (isHome) {
    return (
      <a href={`#${id}`} className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link to={`/#${id}`} className={className}>
      {children}
    </Link>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === "/";
  const isActivities = pathname.startsWith("/activities");
  const isWorkshops = pathname.startsWith("/activities/workshops");
  const isEvents = pathname.startsWith("/activities/events");
  const isGcScience = pathname.startsWith("/activities/gc-science");
  const isResearch = pathname === "/research" || pathname.startsWith("/research/");
  const isMerchandise = pathname === "/merchandise";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const headerClass = [
    "site-header",
    scrolled ? "is-scrolled" : "",
    menuOpen ? "is-menu-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={headerClass}>
      <a href="#main-content" className="skip-link">
        {t("nav.skipToContent")}
      </a>

      <div className="topbar">
        <div className="container topbar-inner">
          <p className="topbar-tagline">{t("topbar.tagline")}</p>

          <div className="topbar-right">
            <span className="topbar-affiliation">{t("topbar.affiliation")}</span>
            <LangSwitch lang={lang} setLang={setLang} label={t("lang.label")} />
          </div>
        </div>
      </div>

      <div className="navbar-wrap">
        <div className="container navbar-inner">
          <Link
            to="/"
            className="brand"
            aria-label="SSTIA"
            onClick={() => {
              setMenuOpen(false);
              if (isHome) window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <img src={logo} alt="" className="brand-logo" />
            <span className="brand-text">
              <strong>SSTIA</strong>
              <small>
                <span>{t("brand.line1")}</span>
                {t("brand.line2") && <span>{t("brand.line2")}</span>}
              </small>
            </span>
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            id="primary-navigation"
            className={`nav-menu${menuOpen ? " is-open" : ""}`}
            aria-label={t("nav.primary")}
            onClick={() => setMenuOpen(false)}
          >
            <ul className="nav-list">
              <li className="nav-item">
                <NavTarget id="home" isHome={isHome} className="nav-link">
                  {t("nav.home")}
                </NavTarget>
              </li>

              <li className="nav-item has-dropdown">
                <Link
                  to="/activities"
                  className={`nav-link${isActivities ? " is-active" : ""}`}
                  aria-haspopup="true"
                >
                  {t("nav.activities")}
                  <span className="nav-caret" aria-hidden="true">
                    ▾
                  </span>
                </Link>

                <ul className="dropdown-menu">
                  <li>
                    <Link
                      to="/activities/workshops"
                      className={`dropdown-link${isWorkshops ? " is-active" : ""}`}
                    >
                      {t("nav.workshops")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/activities/events"
                      className={`dropdown-link${isEvents ? " is-active" : ""}`}
                    >
                      {t("nav.events")}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/activities/gc-science"
                      className={`dropdown-link${isGcScience ? " is-active" : ""}`}
                    >
                      {t("nav.gcScience")}
                    </Link>
                  </li>
                </ul>
              </li>

              <li className="nav-item">
                <Link
                  to="/research"
                  className={`nav-link${isResearch ? " is-active" : ""}`}
                >
                  {t("nav.research")}
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/merchandise"
                  className={`nav-link${isMerchandise ? " is-active" : ""}`}
                >
                  {t("nav.merchandise")}
                </Link>
              </li>
            </ul>

            <div className="mobile-lang">
              <span>{t("lang.label")}</span>
              <LangSwitch lang={lang} setLang={setLang} label={t("lang.label")} />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
