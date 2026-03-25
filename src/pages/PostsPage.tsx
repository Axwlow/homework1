import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePosts } from '../features/PostList/model/hooks/usePosts';
import { PostLengthFilter } from '../features/PostLengthFilter/lib/ui/PostLengthFilter';
import styles from './Pages.module.css';

export const PostsPage = () => {
  const [minTitleLength, setMinTitleLength] = useState(0);
  const { posts, loading, error } = usePosts({});

  // Фильтруем посты по длине заголовка
  const filteredPosts = posts.filter(post => post.title.length >= minTitleLength);

  if (loading) return <div className={styles.loading}>Загрузка постов...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.page}>
      <h1>Все посты</h1>
      
      {/* Фильтр по длине заголовка */}
      <PostLengthFilter onFilterChange={setMinTitleLength} />
      
      <div className={styles.postsStats}>
        Показано: {filteredPosts.length} из {posts.length} постов
        {minTitleLength > 0 && ` (минимальная длина: ${minTitleLength})`}
      </div>
      
      <div className={styles.postsList}>
        {filteredPosts.map(post => (
          <Link to={`/posts/${post.id}`} key={post.id} className={styles.postCard}>
            <h3>
              {post.title}
              {post.title.length < 20 && <span className={styles.shortTitle}> (короткий)</span>}
            </h3>
            <p>{post.body.slice(0, 100)}...</p>
            <div className={styles.postMeta}>
              <span>Автор: Пользователь {post.userId}</span>
              <span>Длина заголовка: {post.title.length} символов</span>
              <span>→ Читать</span>
            </div>
          </Link>
        ))}
      </div>
      
      {filteredPosts.length === 0 && (
        <div className={styles.empty}>
          <p>Нет постов с заголовком длиной ≥ {minTitleLength} символов</p>
          <button 
            onClick={() => setMinTitleLength(0)} 
            className={styles.resetFilter}
          >
            Сбросить фильтр
          </button>
        </div>
      )}
    </div>
  );
};