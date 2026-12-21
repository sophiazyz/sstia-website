import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import PostCard from "../components/PostCard";
import { useLanguage } from "../i18n/useLanguage";
import gcScienceImg from "../assets/covers/gc-science.jpg";
import { formatPostDate, getPosts } from "./gcscience/posts";
import "./gcscience/gcscience.css";

function GCScience() {
  const { t } = useLanguage();
  const posts = getPosts();

  return (
    <Layout>
      <PageHero
        title={t("pages.gcscience.title")}
        description={t("pages.gcscience.desc")}
        backgroundImage={gcScienceImg}
        crumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.activities"), to: "/activities" },
          { label: t("pages.gcscience.title") },
        ]}
      />

      <section className="section bg-light gcs-section">
        <div className="container">
          <div className="posts-grid">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                to={`/activities/gc-science/${post.id}`}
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
        </div>
      </section>
    </Layout>
  );
}

export default GCScience;
