interface Post {
  id: number;
  title: string;
  body: string;
}

// Фильтрует посты по минимальной длине заголовка
export const filterByLength = (
  posts: Post[],
  minLength: number
): Post[] => {
  if (minLength <= 0) return posts;
  
  return posts.filter(post => post.title.length >= minLength);
};