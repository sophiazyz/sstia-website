import { Link, useParams } from "react-router-dom";
import Layout from "../../components/Layout";
import PageHero from "../../components/PageHero";
import PostCard from "../../components/PostCard";
import { useLanguage } from "../../i18n/useLanguage";
import { eventFallbackImage, eventYearImages } from "../../data/eventMedia";
import { formatPostDate, getEventsByYear } from "./posts";
import "./events.css";

function YearEvents() {
  const { year = "" } = useParams();
  const { t } = useLanguage();
  const events = getEventsByYear(year);

  const description =
    events.length > 0
      ? events.length === 1
        ? t("pages.events.countOne", { year })
        : t("pages.events.countMany", { count: events.length, year })
      : t("pages.events.noEventsInYear", { year });

  return (
    <Layout>
      <PageHero
        title={t("pages.events.yearTitle", { year })}
        description={description}
        backgroundImage={eventYearImages[year] ?? eventFallbackImage}
        crumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("pages.events.title"), to: "/activities/events" },
          { label: year },
        ]}
      />

      <section className="section bg-light">
        <div className="container">
          {events.length > 0 ? (
            <div className="posts-grid">
              {events.map((post) => (
                <PostCard
                  key={post.id}
                  to={`/activities/events/${year}/${post.id}`}
                  title={post.title}
                  author={post.author}
                  date={formatPostDate(post.publishTime)}
                  cover={post.cover}
                  pinned={post.pinned}
                  readLabel={t("common.readMore")}
                  pinnedLabel={t("common.pinned")}
                />
              ))}
            </div>
          ) : (
            <div className="evt-empty">
              <p>{t("pages.events.noEvents")}</p>
              <Link to="/activities/events" className="btn btn-outline-primary">
                ← {t("pages.events.title")}
              </Link>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}

export default YearEvents;
