import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Layout from "./Layout";
import PageHero, { type Crumb } from "./PageHero";
import { useLanguage } from "../i18n/useLanguage";
import "../pages/gcscience/gcscience.css";

export interface PostDetailData {
  title: string;
  author: string;
  publishTime: string;
  sourceUrl?: string;
  cover?: string;
}

interface PostDetailProps {
  post?: PostDetailData;
  content: string;
  date: string;
  crumbs: Crumb[];
  backTo: string;
  backLabel: string;
  notFoundMessage: string;
}

export default function PostDetail({
  post,
  content,
  date,
  crumbs,
  backTo,
  backLabel,
  notFoundMessage,
}: PostDetailProps) {
  const { t } = useLanguage();
  const progressFillRef = useRef<HTMLDivElement>(null);
  const progressCountRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 1;

      if (progressFillRef.current) {
        progressFillRef.current.style.height = `${progress * 100}%`;
      }

      if (progressCountRef.current) {
        progressCountRef.current.textContent = `${Math.round(progress * 100)}%`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);

      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  if (!post) {
    return (
      <Layout>
        <PageHero
          title={t("common.notFound")}
          description={notFoundMessage}
          crumbs={crumbs}
          compact
        />

        <section className="section bg-light">
          <div className="container">
            <Link to={backTo} className="btn btn-outline-primary">
              ← {backLabel}
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHero
        title={post.title}
        crumbs={crumbs}
        backgroundImage={post.cover || undefined}
        compact
      >
        <div className="post-meta">
          <span>{post.author}</span>
          <span className="post-meta-sep" aria-hidden="true">
            ·
          </span>
          <span>{date}</span>

          {post.sourceUrl && (
            <>
              <span className="post-meta-sep" aria-hidden="true">
                ·
              </span>
              <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer">
                {t("common.original")}
              </a>
            </>
          )}
        </div>
      </PageHero>

      <section className="section post-section bg-light">
        <div className="container">
          <div className="post-content-wrap">
            <article
              className="post-content"
              dangerouslySetInnerHTML={{ __html: content }}
            />

            <div className="post-back">
              <Link to={backTo} className="btn btn-outline-primary">
                ← {backLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <aside className="post-progress" aria-hidden="true">
        <div className="post-progress-track">
          <div className="post-progress-fill" ref={progressFillRef} />
        </div>
        <span className="post-progress-count" ref={progressCountRef}>
          0%
        </span>
      </aside>
    </Layout>
  );
}
