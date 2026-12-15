import type { Messages } from "@/messages/ru";

export const en: Messages = {
  site: {
    title: "Posts Reader",
    description: "Read posts and their comments.",
    homeLink: "Home",
  },
  localeSwitcher: {
    label: "Language",
  },
  posts: {
    heading: "Posts",
    readMore: "Read more",
    showMore: "Show more",
    loading: "Loading…",
    loadError: "Failed to load posts. Please try again.",
  },
  breadcrumbs: {
    navLabel: "Breadcrumbs",
    home: "Home",
  },
  post: {
    commentsLink: "Comments",
    back: "Back",
    author: (name: string) => `Author: ${name}`,
  },
  comments: {
    heading: "Comments",
    pageTitle: (postTitle: string) => `Comments: ${postTitle}`,
    empty: "No comments yet",
    backToPost: "Back to post",
    added: (total: number) => `Comment added. Total comments: ${total}`,
  },
  commentForm: {
    heading: "Add a comment",
    nameLabel: "Name",
    emailLabel: "Email",
    bodyLabel: "Comment",
    submit: "Submit",
    submitting: "Submitting…",
    submitError: "Failed to submit the comment. Please try again.",
    errors: {
      required: "This field is required",
      invalidEmail: "Enter a valid email",
      tooLong: (max: number) => `No more than ${max} characters`,
    },
  },
  error: {
    title: "Something went wrong",
    message: "Failed to load data. Check your connection and try again.",
    retryButton: "Try again",
  },
  notFound: {
    title: "Page not found",
    message:
      "There is no such page. It may have been removed or the address is wrong.",
    homeLink: "Home",
  },
};
