import { useParams } from "react-router-dom";
import PostDetail from "../../components/PostDetail";
import { useLanguage } from "../../i18n/useLanguage";
import { formatPostDate, getPost, getPostContent } from "./posts";

function GCSciencePost() {
  const { postId = "" } = useParams();
  const { t } = useLanguage();
  const post = getPost(postId);

  const crumbs = [
    { label: t("nav.home"), to: "/" },
    { label: t("pages.gcscience.title"), to: "/activities/gc-science" },
    ...(post ? [{ label: post.title }] : []),
  ];

  return (
    <PostDetail
      post={post}
      content={post ? getPostContent(post.id) : ""}
      date={post ? formatPostDate(post.publishTime) : ""}
      crumbs={crumbs}
      backTo="/activities/gc-science"
      backLabel={t("post.backToGcScience")}
      notFoundMessage={t("common.postNotFound")}
    />
  );
}

export default GCSciencePost;
