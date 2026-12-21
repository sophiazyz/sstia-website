import { Link } from "react-router-dom";
import Layout from "./Layout";
import PageHero from "./PageHero";
import SectionHeading from "./SectionHeading";
import { workshops } from "../data/workshops";
import { useLanguage } from "../i18n/useLanguage";
import "../pages/workshops/Workshops.css";

interface WorkshopDetailProps {
  workshopId: string;
}

export default function WorkshopDetail({ workshopId }: WorkshopDetailProps) {
  const { t, l } = useLanguage();
  const workshop = workshops[workshopId];

  const backButton = (
    <Link to="/activities/workshops" className="btn btn-outline-primary">
      ← {t("workshop.back")}
    </Link>
  );

  if (!workshop) {
    return (
      <Layout>
        <PageHero
          title={t("common.notFound")}
          crumbs={[
            { label: t("nav.home"), to: "/" },
            { label: t("nav.workshops"), to: "/activities/workshops" },
          ]}
          compact
        />

        <section className="section bg-light">
          <div className="container">{backButton}</div>
        </section>
      </Layout>
    );
  }

  const facts = l(workshop.facts);
  const tagline = l(workshop.tagline);

  return (
    <Layout>
      <PageHero
        title={workshop.title}
        description={l(workshop.intro)}
        backgroundImage={workshop.image}
        backgroundFit="contain"
        crumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.workshops"), to: "/activities/workshops" },
          { label: `${workshop.title} · ${workshop.year}` },
        ]}
      />

      <section className="section workshop-content">
        <div className="container">
          <div className="workshop-info-grid">
            <div className="workshop-about">
              <p className="section-eyebrow">{t("workshop.about")}</p>

              <h2 className="workshop-tagline">
                {tagline.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h2>
            </div>

            <div className="workshop-facts">
              <ul className="facts-list">
                <li>
                  <span className="fact-label">{t("workshop.time")}</span>
                  <span className="fact-value">{facts.time}</span>
                </li>
                <li>
                  <span className="fact-label">{t("workshop.location")}</span>
                  <span className="fact-value">{facts.location}</span>
                </li>
                {facts.bring && (
                  <li>
                    <span className="fact-label">{t("workshop.bring")}</span>
                    <span className="fact-value">{facts.bring}</span>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="workshop-topics">
            <SectionHeading
              eyebrow={t("workshop.topics")}
              title={t("workshop.topicsHeading")}
            />

            <div className="topic-grid">
              {workshop.topics.map((topic, index) => (
                <article key={topic.title.en} className="topic-item">
                  <span className="topic-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="topic-title">{l(topic.title)}</h3>
                  {l(topic.paragraphs).map((paragraph) => (
                    <p key={paragraph} className="topic-text">
                      {paragraph}
                    </p>
                  ))}
                </article>
              ))}
            </div>
          </div>

          <div className="workshop-materials">
            <SectionHeading
              eyebrow={t("workshop.resources")}
              title={t("workshop.resourcesHeading")}
            />

            <div className="materials-list">
              {workshop.resources.map((resource, index) => (
                <a
                  key={`${resource.href}-${index}`}
                  href={resource.href}
                  className="material-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="material-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="material-name">{l(resource.label)}</span>
                  <span className="material-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="workshop-back">{backButton}</div>
        </div>
      </section>
    </Layout>
  );
}
