import { Link } from "react-router-dom";
import EduCard from "../components/EduCard";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import type { Localized } from "../i18n/localized";
import { useLanguage } from "../i18n/useLanguage";
import workshop2025Img from "../assets/covers/workshop-2025.jpg";
import workshop2026Img from "../assets/covers/workshop-2026.jpg";
import "../pages/workshops/Workshops.css";

interface WorkshopLink {
  to: string;
  label: Localized;
}

interface WorkshopYear {
  year: string;
  image: string;
  code: Localized;
  items: WorkshopLink[];
}

const workshopYears: WorkshopYear[] = [
  {
    year: "2026",
    image: workshop2026Img,
    code: { en: "WORKSHOPS/26FA-27SU", zh: "Workshops / 26FA-27SU" },
    items: [
      { to: "/activities/workshops/2026/latex", label: { en: "LaTeX", zh: "LaTeX" } },
      { to: "/activities/workshops/2026/upc", label: { en: "UPC", zh: "UPC" } },
      {
        to: "/activities/workshops/2026/solidworks",
        label: { en: "SolidWorks", zh: "SolidWorks" },
      },
      {
        to: "/activities/workshops/2026/github-workshop",
        label: { en: "GitHub Workshop", zh: "GitHub Workshop" },
      },
    ],
  },
  {
    year: "2025",
    image: workshop2025Img,
    code: { en: "WORKSHOPS/25FA-26SU", zh: "Workshops / 25FA-26SU" },
    items: [
      { to: "/activities/workshops/2025/latex", label: { en: "LaTeX", zh: "LaTeX" } },
      { to: "/activities/workshops/2025/upc", label: { en: "UPC", zh: "UPC" } },
      {
        to: "/activities/workshops/2025/solidworks",
        label: { en: "SolidWorks", zh: "SolidWorks" },
      },
      { to: "/activities/workshops/2025/python", label: { en: "Python", zh: "Python" } },
      {
        to: "/activities/workshops/2025/liming-cup-sample-car",
        label: { en: "Liming Cup Sample Car", zh: "黎明杯样车" },
      },
      {
        to: "/activities/workshops/2025/deep-learning",
        label: { en: "Deep Learning", zh: "深度学习" },
      },
    ],
  },
];

function Workshops() {
  const { t, l } = useLanguage();

  return (
    <Layout>
      <PageHero
        title={t("pages.workshops.title")}
        description={t("pages.workshops.desc")}
        backgroundImage={workshop2026Img}
        crumbs={[
          { label: t("nav.home"), to: "/" },
          { label: t("nav.activities"), to: "/activities" },
          { label: t("pages.workshops.title") },
        ]}
      />

      <section className="section bg-light archive-section">
        <div className="container">
          <div className="archive-grid">
            {workshopYears.map((yearGroup) => (
              <EduCard
                key={yearGroup.year}
                image={yearGroup.image}
                imageAlt={t("pages.workshops.yearTitle", { year: yearGroup.year })}
                meta={[{ icon: "calendar", text: yearGroup.year }]}
                tags={[l(yearGroup.code)]}
                title={t("pages.workshops.yearTitle", { year: yearGroup.year })}
              >
                <ul className="workshop-list">
                  {yearGroup.items.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to} className="workshop-link">
                        <span>{l(item.label)}</span>
                        <span className="workshop-arrow" aria-hidden="true">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </EduCard>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Workshops;
