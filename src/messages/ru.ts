export const ru = {
  site: {
    title: "Posts Reader",
    description: "Читайте посты и комментарии к ним.",
    homeLink: "На главную",
  },
  localeSwitcher: {
    label: "Язык",
  },
  posts: {
    heading: "Посты",
    readMore: "Читать дальше",
    showMore: "Показать ещё",
    loading: "Загрузка…",
    loadError: "Не удалось загрузить посты. Попробуйте ещё раз.",
  },
  breadcrumbs: {
    navLabel: "Навигационная цепочка",
    home: "Главная",
  },
  post: {
    commentsLink: "Комментарии",
    back: "Назад",
    author: (name: string) => `Автор: ${name}`,
  },
  comments: {
    heading: "Комментарии",
    pageTitle: (postTitle: string) => `Комментарии: ${postTitle}`,
    empty: "Комментариев пока нет",
    backToPost: "К посту",
    added: (total: number) =>
      `Комментарий добавлен. Всего комментариев: ${total}`,
  },
  commentForm: {
    heading: "Добавить комментарий",
    nameLabel: "Имя",
    emailLabel: "Email",
    bodyLabel: "Комментарий",
    submit: "Отправить",
    submitting: "Отправка…",
    submitError: "Не удалось отправить комментарий. Попробуйте ещё раз.",
    errors: {
      required: "Заполните поле",
      invalidEmail: "Введите корректный email",
      tooLong: (max: number) => `Не больше ${max} символов`,
    },
  },
  error: {
    title: "Что-то пошло не так",
    message:
      "Не удалось загрузить данные. Проверьте соединение и попробуйте ещё раз.",
    retryButton: "Попробовать снова",
  },
  notFound: {
    title: "Страница не найдена",
    message:
      "Такой страницы нет. Возможно, она была удалена или адрес неверен.",
    homeLink: "На главную",
  },
};

export type Messages = typeof ru;
