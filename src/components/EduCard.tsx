import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import placeholderImage from "../assets/placeholders/placeholder.svg";

export type CardMetaIcon = "calendar" | "clock" | "pin" | "tag" | "user";

export interface EduCardMetaItem {
  icon?: CardMetaIcon;
  text: string;
}

interface EduCardProps {
  image?: string;
  imageAlt?: string;
  cornerBadge?: string;
  tags?: string[];
  meta?: EduCardMetaItem[];
  title: string;
  description?: string | string[];
  children?: ReactNode;
  action?: ReactNode;
  /** When set, the whole card becomes a link (do not nest links inside). */
  to?: string;
  onMediaClick?: () => void;
  mediaButtonLabel?: string;
  className?: string;
}

const metaIcons: Record<CardMetaIcon, ReactNode> = {
  calendar: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3.5" width="12" height="10.5" />
      <path d="M5 1.75v3M11 1.75v3M2 6.75h12" />
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="8" r="5.75" />
      <path d="M8 4.75V8l2.25 1.5" />
    </svg>
  ),
  pin: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 14.25s4.5-4.1 4.5-7.6a4.5 4.5 0 0 0-9 0c0 3.5 4.5 7.6 4.5 7.6z" />
      <circle cx="8" cy="6.5" r="1.5" />
    </svg>
  ),
  tag: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 2.5h5l7 7-4.5 4.5-7-7v-4.5z" />
      <circle cx="5" cy="5.5" r="1" />
    </svg>
  ),
  user: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="5.5" r="2.75" />
      <path d="M2.75 14c.6-2.6 2.65-4.1 5.25-4.1s4.65 1.5 5.25 4.1" />
    </svg>
  ),
};

function MetaIcon({ icon }: { icon: CardMetaIcon }) {
  return (
    <span className="edu-card-meta-icon" aria-hidden="true">
      {metaIcons[icon]}
    </span>
  );
}

export default function EduCard({
  image,
  imageAlt = "",
  cornerBadge,
  tags,
  meta,
  title,
  description,
  children,
  action,
  to,
  onMediaClick,
  mediaButtonLabel,
  className,
}: EduCardProps) {
  const media = (
    <>
      <img
        src={image || placeholderImage}
        alt={imageAlt}
        loading="lazy"
        className="card-img-top"
      />
      {cornerBadge && <span className="edu-card-pin">{cornerBadge}</span>}
    </>
  );

  const card = (
    <article className={`card hover-shadow edu-card${className ? ` ${className}` : ""}`}>
      <div className="edu-card-media">
        {onMediaClick ? (
          <button
            type="button"
            className="edu-card-media-btn"
            onClick={onMediaClick}
            aria-label={mediaButtonLabel}
          >
            {media}
          </button>
        ) : (
          media
        )}
      </div>

      <div className="card-body edu-card-body">
        {(meta?.length || tags?.length) ? (
          <ul className="edu-card-meta">
            {meta?.map((item, index) => (
              <li key={`${item.text}-${index}`} className="edu-card-meta-item">
                {item.icon && <MetaIcon icon={item.icon} />}
                <span>{item.text}</span>
              </li>
            ))}

            {tags?.map((tag) => (
              <li key={tag} className="edu-card-meta-item">
                <MetaIcon icon="tag" />
                <span>{tag}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <h3 className="card-title edu-card-title">{title}</h3>

        {description &&
          (Array.isArray(description) ? (
            description.map((paragraph, index) => (
              <p key={`${index}-${paragraph.slice(0, 24)}`} className="card-text edu-card-text">
                {paragraph}
              </p>
            ))
          ) : (
            <p className="card-text edu-card-text">{description}</p>
          ))}

        {children}

        {action && <div className="edu-card-footer">{action}</div>}
      </div>
    </article>
  );

  if (to) {
    return (
      <Link to={to} className="edu-card-link">
        {card}
      </Link>
    );
  }

  return card;
}
