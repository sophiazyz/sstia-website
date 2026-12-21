import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  light?: boolean;
  action?: ReactNode;
}

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
  action,
}: SectionHeadingProps) {
  const classes = [
    "section-heading",
    align === "center" ? "section-heading--center" : "",
    light ? "section-heading--light" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}

      <div className="section-heading-row">
        <h2 className="section-title">{title}</h2>
        <span className="section-line" aria-hidden="true" />
        {action && <div className="section-heading-action">{action}</div>}
      </div>

      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}
