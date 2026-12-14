// Shapes below were captured from real jsonplaceholder API responses on 2026-12-12.

export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export type User = {
  id: number;
  name: string;
};

export type Comment = {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
};

export type NewComment = { name: string; email: string; body: string };

// POST /posts/{id}/comments response: postId is a string, id is always 501.
export type CreatedComment = {
  name: string;
  email: string;
  body: string;
  postId: string;
  id: number;
};
