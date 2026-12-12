export const ru = {
  site: {
    title: "Posts Reader",
    description: "Читайте посты и комментарии к ним.",
    homeLink: "На главную",
  },
  posts: {
    heading: "Посты",
    readMore: "Читать дальше",
    showMore: "Показать ещё",
    loading: "Загрузка…",
    loadError: "Не удалось загрузить посты. Попробуйте ещё раз.",
  },
  post: {
    commentsLink: "Комментарии",
  },
} as const;

export type Messages = typeof ru;
