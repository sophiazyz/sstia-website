import { useParams } from "react-router-dom";
import PostDetail from "../../components/PostDetail";
import { useLanguage } from "../../i18n/useLanguage";
import { formatPostDate, getEvent, getEventContent } from "./posts";

function EventPost() {
  const { year = "", postId = "" } = useParams();
  const { t } = useLanguage();
  const post = getEvent(postId);
  const postExists = Boolean(post && post.publishTime.slice(0, 4) === year);
  const validPost = postExists ? post : undefined;

  const crumbs = [
    { label: t("nav.home"), to: "/" },
    { label: t("pages.events.title"), to: "/activities/events" },
    { label: year, to: `/activities/events/${year}` },
    ...(validPost ? [{ label: validPost.title }] : []),
  ];

  return (
    <PostDetail
      post={validPost}
      content={validPost ? getEventContent(validPost.id) : ""}
      date={validPost ? formatPostDate(validPost.publishTime) : ""}
      crumbs={crumbs}
      backTo={`/activities/events/${year}`}
      backLabel={t("post.backToYear", { year })}
      notFoundMessage={t("common.eventNotFound")}
    />
  );
}

export default EventPost;
