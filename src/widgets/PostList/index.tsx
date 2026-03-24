import { useMemo } from 'react';
import { PostCard } from '../../entities/post/ui/PostCard';
import { CommentList } from '../CommentList/ui/CommentList';
import { mockComments } from '../../shared/lib/mocks/comments';
import styles from './PostList.module.css';

interface Post {
  id: number;
  title: string;
  body: string;
}

interface PostListProps {
  posts: Post[];
  minTitleLength?: number;
}

export const PostList = ({ posts, minTitleLength = 0 }: PostListProps) => {
  // Фильтруем посты по длине заголовка
  const filteredPosts = useMemo(() => {
    if (minTitleLength <= 0) return posts;
    return posts.filter(post => post.title.length >= minTitleLength);
  }, [posts, minTitleLength]);

  return (
    <div className={styles.list}>
      <h2 className={styles.title}>
        Все посты ({filteredPosts.length})
      </h2>
      
      {filteredPosts.map(post => (
        <div key={post.id} className={styles.postItem}>
          <PostCard 
            title={post.title}
            body={post.body}
          />
          {/* Комментарии под каждым постом - одна кнопка */}
          <CommentList comments={mockComments} />
        </div>
      ))}
      
      {filteredPosts.length === 0 && (
        <p className={styles.empty}>
          Нет постов с заголовком длиной ≥ {minTitleLength} символов
        </p>
      )}
    </div>
  );
};