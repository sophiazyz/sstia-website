import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import PageHero from "../components/PageHero";
import { useLanguage } from "../i18n/useLanguage";

function NotFound() {
  const { t } = useLanguage();

  return (
    <Layout>
      <PageHero
        title={t("common.notFound")}
        description={t("common.pageNotFound")}
        crumbs={[{ label: t("nav.home"), to: "/" }]}
        compact
      />

      <section className="section bg-light">
        <div className="container">
          <Link to="/" className="btn btn-primary">
            {t("common.backHome")}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </Layout>
  );
}

export default NotFound;
