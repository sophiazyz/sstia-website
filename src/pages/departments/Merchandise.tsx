import { useEffect, useState } from "react";
import EduCard from "../../components/EduCard";
import Layout from "../../components/Layout";
import PageHero from "../../components/PageHero";
import { merchItems, type MerchItem } from "../../data/merchandise";
import { useLanguage } from "../../i18n/useLanguage";
import publicityImg from "../../assets/covers/department-publicity.jpg";
import "./Departments.css";

function Merchandise() {
  const { t, l } = useLanguage();
  const [lightboxItem, setLightboxItem] = useState<MerchItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxItem(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxItem]);

  return (
    <Layout>
      <PageHero
        title={t("pages.merchandise.title")}
        description={t("pages.merchandise.desc")}
        backgroundImage={publicityImg}
        crumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("department.publicity"), to: "/departments/publicity" },
          { label: t("nav.merchandise") },
        ]}
      />

      <section className="section bg-light merch-section">
        <div className="container">
          <div className="merch-grid">
            {merchItems.map((item, index) => {
              const name = l(item.description);

              return (
                <EduCard
                  key={`${item.alt}-${index}`}
                  className="merch-card"
                  image={item.src}
                  imageAlt={name}
                  title={name}
                  onMediaClick={() => setLightboxItem(item)}
                  mediaButtonLabel={t("pages.merchandise.enlarge", { name })}
                />
              );
            })}
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div
          className="lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={l(lightboxItem.description)}
          onClick={() => setLightboxItem(null)}
        >
          <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
            <img
              src={lightboxItem.src}
              alt={l(lightboxItem.description)}
              className="lightbox-image"
            />
            <button
              type="button"
              className="lightbox-close"
              aria-label={t("pages.merchandise.closeLightbox")}
              onClick={() => setLightboxItem(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Merchandise;
