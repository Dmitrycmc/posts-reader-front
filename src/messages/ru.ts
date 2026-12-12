export const ru = {
  site: {
    title: "Posts Reader",
    description: "Читайте посты и комментарии к ним.",
    homeLink: "На главную",
  },
  posts: {
    heading: "Посты",
    readMore: "Читать дальше",
  },
} as const;

export type Messages = typeof ru;
