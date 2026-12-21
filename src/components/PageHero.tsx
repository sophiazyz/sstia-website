import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import defaultBackground from "../assets/hero/hero-1.jpg";
import { useLanguage } from "../i18n/useLanguage";

export interface Crumb {
  label: string;
  to?: string;
}

interface PageHeroProps {
  title: string;
  description?: string;
  crumbs?: Crumb[];
  backgroundImage?: string;
  compact?: boolean;
  backgroundFit?: "cover" | "contain";
  children?: ReactNode;
}

export default function PageHero({
  title,
  description,
  crumbs,
  backgroundImage,
  compact = false,
  backgroundFit = "cover",
  children,
}: PageHeroProps) {
  const { t } = useLanguage();
  const background = backgroundImage || defaultBackground;
  const ancestors = (crumbs ?? []).filter(
    (crumb): crumb is Crumb & { to: string } => Boolean(crumb.to),
  );

  return (
    <section
      className={`page-title-section ${backgroundFit === "contain" ? "bg-contain" : "bg-cover"}${compact ? " page-title-section--compact" : ""}`}
      style={
        backgroundFit === "cover"
          ? { backgroundImage: `url(${background})` }
          : undefined
      }
    >
      {backgroundFit === "contain" && (
        <div
          className="page-title-bg"
          aria-hidden="true"
          style={{ backgroundImage: `url(${background})` }}
        />
      )}

      <div className="container page-title-inner">
        <nav className="custom-breadcrumb" aria-label={t("nav.breadcrumb")}>
          <ol>
            {ancestors.map((crumb, index) => (
              <li key={`${crumb.label}-${index}`}>
                <Link to={crumb.to}>{crumb.label}</Link>
                <span className="crumb-sep" aria-hidden="true">
                  ›
                </span>
              </li>
            ))}
            <li>
              <h1 className="page-title-current" aria-current="page">
                {title}
              </h1>
            </li>
          </ol>
        </nav>

        {description && <p className="page-title-desc">{description}</p>}

        {children}
      </div>
    </section>
  );
}
