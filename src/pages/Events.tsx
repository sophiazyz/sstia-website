import { Link } from "react-router-dom";
import EduCard from "../components/EduCard";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import { useLanguage } from "../i18n/useLanguage";
import innovationEventImg from "../assets/covers/innovation-event.jpg";
import {
  eventFallbackImage,
  eventYearImages,
} from "../data/eventMedia";
import { getEventYears } from "./events/posts";
import "./events/events.css";

function Events() {
  const { t } = useLanguage();
  const years = getEventYears();

  return (
    <Layout>
      <PageHero
        title={t("pages.events.title")}
        description={t("pages.events.desc")}
        backgroundImage={innovationEventImg}
        crumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.activities"), to: "/activities" },
          { label: t("pages.events.title") },
        ]}
      />

      <section className="section bg-light archive-section">
        <div className="container">
          <div className="archive-grid">
            {years.map(({ year, count }) => {
              const countText =
                count === 1
                  ? t("pages.events.countOne", { year })
                  : t("pages.events.countMany", { count, year });

              return (
                <EduCard
                  key={year}
                  image={eventYearImages[year] ?? eventFallbackImage}
                  imageAlt={t("pages.events.yearTitle", { year })}
                  meta={[{ icon: "calendar", text: year }]}
                  tags={[t("pages.events.title")]}
                  title={t("pages.events.yearTitle", { year })}
                  description={countText}
                  action={
                    <Link
                      to={`/activities/events/${year}`}
                      className="btn btn-primary btn-sm"
                    >
                      {t("pages.events.viewEvents")}
                      <span aria-hidden="true">→</span>
                    </Link>
                  }
                />
              );
            })}
          </div>

          {years.length === 0 && (
            <p className="evt-empty">{t("pages.events.noEvents")}</p>
          )}
        </div>
      </section>
    </Layout>
  );
}

export default Events;
