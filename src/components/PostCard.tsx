import EduCard from "./EduCard";

interface PostCardProps {
  to: string;
  title: string;
  author: string;
  date: string;
  cover: string;
  pinned?: boolean;
  readLabel: string;
  pinnedLabel: string;
}

export default function PostCard({
  to,
  title,
  author,
  date,
  cover,
  pinned = false,
  readLabel,
  pinnedLabel,
}: PostCardProps) {
  return (
    <EduCard
      to={to}
      image={cover}
      imageAlt={title}
      cornerBadge={pinned ? pinnedLabel : undefined}
      meta={[
        { icon: "calendar", text: date },
        { icon: "user", text: author },
      ]}
      title={title}
      action={
        <span className="btn btn-primary btn-sm">
          {readLabel}
          <span aria-hidden="true">→</span>
        </span>
      }
    />
  );
}
