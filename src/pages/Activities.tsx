import { Link } from "react-router-dom";
import EduCard from "../components/EduCard";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import { activities } from "../data/activities";
import hero1Img from "../assets/hero/hero-1.jpg";
import { useLanguage } from "../i18n/useLanguage";

function Activities() {
  const { t, l } = useLanguage();

  return (
    <Layout>
      <PageHero
        title={t("home.activitiesTitle")}
        description={t("home.activitiesIntro")}
        backgroundImage={hero1Img}
        crumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.activities") },
        ]}
      />

      <section className="section bg-light archive-section">
        <div className="container">
          <div className="activity-grid">
            {activities.map((activity) => (
              <EduCard
                key={activity.to}
                image={activity.image}
                imageAlt={l(activity.title)}
                title={l(activity.title)}
                description={l(activity.description)}
                action={
                  <Link to={activity.to} className="btn btn-primary btn-sm">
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

export default Activities;
