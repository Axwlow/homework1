export interface Post {
  id: number;
  title: string;
  body: string;
}

export const mockPosts: Post[] = [
  { id: 1, title: 'Краткий пост', body: 'Содержание первого поста' },
  { id: 2, title: 'Средний пост для примера', body: 'Содержание второго поста' },
  { id: 3, title: 'Очень-очень длинный заголовок поста', body: 'Содержание третьего поста' },
  { id: 4, title: 'Коротко', body: 'Четвертый пост' },
  { id: 5, title: 'Длинный заголовок для фильтрации', body: 'Пятый пост' },
];