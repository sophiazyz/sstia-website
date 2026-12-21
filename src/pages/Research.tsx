import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import researchHeroImg from "../assets/hero/hero-2.jpg";
import { useLanguage } from "../i18n/useLanguage";
import "./Research.css";

const RESEARCH_PLATFORM_URL = "https://undergradresearch.gc.sjtu.edu.cn/";

function Research() {
  const { t } = useLanguage();

  return (
    <Layout>
      <PageHero
        title={t("pages.research.title")}
        description={t("pages.research.desc")}
        backgroundImage={researchHeroImg}
        crumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("pages.research.title") },
        ]}
      />

      <section className="section bg-light research-section">
        <div className="container">
          <div className="research-content">
            <p className="section-eyebrow">{t("pages.research.eyebrow")}</p>

            <h2 className="research-title">{t("pages.research.heading")}</h2>

            <p className="research-text">{t("pages.research.p1")}</p>
            <p className="research-text">{t("pages.research.p2")}</p>

            <div className="research-actions">
              <a
                href={RESEARCH_PLATFORM_URL}
                className="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("pages.research.cta")}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Research;
