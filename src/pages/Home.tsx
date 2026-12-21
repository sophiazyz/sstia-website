import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EduCard from "../components/EduCard";
import Layout from "../components/Layout";
import SectionHeading from "../components/SectionHeading";
import { activities } from "../data/activities";
import type { Localized } from "../i18n/localized";
import { useLanguage } from "../i18n/useLanguage";
import "../App.css";

import aboutSstiaImg from "../assets/covers/about-sstia.jpg";
import competitionImg from "../assets/covers/department-competition.jpg";
import projectsImg from "../assets/covers/department-projects.jpg";
import publicityImg from "../assets/covers/department-publicity.jpg";

import hero1 from "../assets/hero/hero-1.jpg";
import hero2 from "../assets/hero/hero-2.jpg";
import hero3 from "../assets/hero/hero-3.jpg";
import hero4 from "../assets/hero/hero-4.jpg";
import hero5 from "../assets/hero/hero-5.jpg";

const heroImages = [hero1, hero2, hero3, hero4, hero5];
const SLIDE_INTERVAL = 5000;

const heroTitle: Localized<string[]> = {
  en: ["Technology.", "Innovation.", "Collaboration."],
  zh: ["技术。", "创新。", "协作。"],
};

interface DepartmentLinkContent {
  to: string;
  image: string;
  title: Localized;
  description: Localized;
}

const departmentLinks: DepartmentLinkContent[] = [
  {
    to: "/departments/competition",
    image: competitionImg,
    title: { en: "Competition", zh: "竞赛部" },
    description: {
      en: "Workshops & Mechanical Competition Prototypes",
      zh: "Workshop 与机械竞赛原型开发",
    },
  },
  {
    to: "/departments/projects",
    image: projectsImg,
    title: { en: "Projects", zh: "项目部" },
    description: {
      en: "GC Science & Mentor Meetups",
      zh: "GC Science 与导师面对面",
    },
  },
  {
    to: "/departments/publicity",
    image: publicityImg,
    title: { en: "Publicity", zh: "宣传部" },
    description: {
      en: "Social Media & SSTIA Merchandise Design",
      zh: "新媒体运营与 SSTIA 文创设计",
    },
  },
];

function Home() {
  const { t, l } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const titleLines = l(heroTitle);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, SLIDE_INTERVAL);

    return () => window.clearInterval(timer);
  }, [currentSlide]);

  const showPrevious = () =>
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  const showNext = () =>
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);

  return (
    <Layout>
      {/* ============================= */}
      {/* Hero slider */}
      {/* ============================= */}

      <section id="home" className="hero-section">
        {heroImages.map((src, index) => (
          <div
            key={index}
            className={`hero-slide${index === currentSlide ? " is-active" : ""}`}
            style={{ backgroundImage: `url(${src})` }}
            aria-hidden="true"
          />
        ))}

        <div className="hero-overlay" aria-hidden="true" />

        <div className="container hero-container">
          <div className="hero-content">
            <p className="hero-subtitle">{t("home.heroSubtitle")}</p>

            <h1>
              {titleLines.map((line) => (
                <span key={line} className="hero-title-line">
                  {line}
                </span>
              ))}
            </h1>

            <p className="hero-desc">{t("home.heroDesc")}</p>

            <Link to="/activities" className="btn btn-primary">
              {t("common.exploreActivities")}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="container hero-controls">
          <div className="hero-dots" role="group" aria-label={t("home.heroDots")}>
            {heroImages.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`hero-dot${index === currentSlide ? " is-active" : ""}`}
                aria-label={t("home.heroSlide", { n: index + 1 })}
                aria-current={index === currentSlide ? "true" : undefined}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>

          <div className="hero-arrows">
            <button
              type="button"
              className="hero-arrow"
              aria-label={t("home.heroPrev")}
              onClick={showPrevious}
            >
              ←
            </button>
            <button
              type="button"
              className="hero-arrow"
              aria-label={t("home.heroNext")}
              onClick={showNext}
            >
              →
            </button>
          </div>
        </div>
      </section>

      {/* ============================= */}
      {/* About */}
      {/* ============================= */}

      <section id="about" className="section about-section">
        <div className="container">
          <div className="about-row">
            <div className="about-copy">
              <SectionHeading
                eyebrow={t("home.aboutEyebrow")}
                title={t("home.aboutTitle")}
              />

              <p className="about-lead">{t("home.aboutLead")}</p>
              <p>{t("home.aboutP1")}</p>
              <p>{t("home.aboutP2")}</p>

              <Link to="/activities" className="btn btn-outline-primary">
                {t("common.learnMore")}
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="about-media">
              <div className="about-media-frame">
                <img
                  src={aboutSstiaImg}
                  alt={t("home.aboutImageAlt")}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= */}
      {/* Activities */}
      {/* ============================= */}

      <section id="activities" className="section bg-gray activities-section">
        <div className="container">
          <SectionHeading
            eyebrow={t("home.activitiesEyebrow")}
            title={t("home.activitiesTitle")}
            intro={t("home.activitiesIntro")}
          />

          <div className="activity-grid">
            {activities.map((activity) => (
              <EduCard
                key={activity.to}
                image={activity.image}
                imageAlt={l(activity.title)}
                title={l(activity.title)}
                description={l(activity.description)}
                action={
                  <Link
                    to={activity.to}
                    className="btn btn-primary btn-sm"
                  >
                    {t("common.learnMore")}
                    <span aria-hidden="true">→</span>
                  </Link>
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============================= */}
      {/* Organization */}
      {/* ============================= */}

      <section id="members" className="section organization-section">
        <div className="container">
          <SectionHeading
            eyebrow={t("home.orgEyebrow")}
            title={t("home.orgTitle")}
            intro={t("home.orgIntro")}
          />

          <div className="org-dept-grid">
            {departmentLinks.map((department) => (
              <EduCard
                key={department.to}
                image={department.image}
                imageAlt={l(department.title)}
                tags={[t("common.department")]}
                title={l(department.title)}
                description={l(department.description)}
                action={
                  <Link
                    to={department.to}
                    className="btn btn-primary btn-sm"
                  >
                    {t("common.learnMore")}
                    <span aria-hidden="true">→</span>
                  </Link>
                }
              />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Home;
