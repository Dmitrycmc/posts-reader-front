import { ru } from "@/messages/ru";

// The one place that maps the UI labels used by the specs to the Russian
// dictionary, so a changed label does not have to be edited in every spec.
export const HOME_LINK = ru.site.homeLink;
export const SWITCHER_LABEL = ru.localeSwitcher.label;
export const HOME_HEADING = ru.posts.heading;
export const SHOW_MORE = ru.posts.showMore;
export const LOADING = ru.posts.loading;
export const COMMENTS_HEADING = ru.comments.heading;
export const COMMENTS_LINK = ru.post.commentsLink;
export const BREADCRUMBS_LABEL = ru.breadcrumbs.navLabel;
export const BREADCRUMB_HOME = ru.breadcrumbs.home;
export const BACK_FROM_POST = ru.post.back;
export const BACK_TO_POST = ru.comments.backToPost;
export const NAME_LABEL = ru.commentForm.nameLabel;
export const EMAIL_LABEL = ru.commentForm.emailLabel;
export const BODY_LABEL = ru.commentForm.bodyLabel;
export const SUBMIT = ru.commentForm.submit;
export const REQUIRED_ERROR = ru.commentForm.errors.required;

const REGEX_SPECIAL_CHARS = /[.*+?^${}()|[\]\\]/g;
// A sentinel total: it is replaced by a number pattern after escaping.
const TOTAL_PLACEHOLDER = 0;

function escapeRegExp(text: string) {
  return text.replace(REGEX_SPECIAL_CHARS, "\\$&");
}

// Matches the "comment added" announcement with any total.
export const ADDED_STATUS = new RegExp(
  `^${escapeRegExp(ru.comments.added(TOTAL_PLACEHOLDER)).replace(
    String(TOTAL_PLACEHOLDER),
    "\\d+",
  )}$`,
);
