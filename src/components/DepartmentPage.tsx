import EduCard from "./EduCard";
import Layout from "./Layout";
import PageHero from "./PageHero";
import {
  departmentContent,
  type DepartmentKey,
} from "../data/departments";
import { useLanguage } from "../i18n/useLanguage";
import "../pages/departments/Departments.css";

interface DepartmentPageProps {
  department: DepartmentKey;
}

export default function DepartmentPage({ department }: DepartmentPageProps) {
  const { t, l } = useLanguage();
  const content = departmentContent[department];
  const title = l(content.title);

  return (
    <Layout>
      <PageHero
        title={title}
        description={l(content.intro)}
        backgroundImage={content.cover}
        crumbs={[
          { label: t("nav.home"), to: "/" },
          { label: title },
        ]}
      />

      <section className="section department-section">
        <div className="container">
          <div className="department-grid">
            {content.cards.map((card) => (
              <EduCard
                key={card.title.en}
                image={card.image}
                imageAlt={l(card.title)}
                tags={[l(card.tag)]}
                title={l(card.title)}
                description={l(card.description)}
              />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
