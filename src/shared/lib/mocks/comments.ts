export interface Comment {
  id: number;
  author: string;
  text: string;
  date: string;
}

export const mockComments: Comment[] = [
  { id: 1, author: 'Анна', text: 'Отличный пост! Спасибо!', date: '10:30' },
  { id: 2, author: 'Петр', text: 'Очень полезная информация', date: '11:15' },
  { id: 3, author: 'Мария', text: 'Жду продолжения!', date: '12:00' },
];