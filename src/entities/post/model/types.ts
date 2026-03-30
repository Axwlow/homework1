export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export interface PostState {
  selectedPostId: number | null;
  filterMinLength: number;
}

export type CreatePostDto = Omit<Post, 'id'>;
export type UpdatePostDto = Partial<Pick<Post, 'title' | 'body'>>;