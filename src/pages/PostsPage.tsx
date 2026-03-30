// import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGetAllPostsQuery } from '../entities/post/api/postsApi';
import { PostLengthFilter } from '../features/PostLengthFilter/lib/ui/PostLengthFilter';
import { useAppSelector } from '../app/providers/store';
import { selectAllPosts, setFilterMinLength } from '../entities/post/model/slice/postSlice';
import { useAppDispatch } from '../app/providers/store';
import styles from './Pages.module.css';

export const PostsPage = () => {
  const dispatch = useAppDispatch();
  const { isLoading, isError } = useGetAllPostsQuery();
  
  // Берем посты из Redux store (после кэширования)
  const allPosts = useAppSelector(selectAllPosts);
  const filterMinLength = useAppSelector((state) => state.posts.filterMinLength);
  
  const handleFilterChange = (length: number) => {
    dispatch(setFilterMinLength(length));
  };

  // Фильтруем посты по длине заголовка
  const filteredPosts = allPosts.filter(post => post.title.length >= filterMinLength);

  if (isLoading) return <div className={styles.loading}>Загрузка постов...</div>;
  if (isError) return <div className={styles.error}>Ошибка загрузки постов</div>;

  return (
    <div className={styles.page}>
      <h1>Все посты</h1>
      
      <PostLengthFilter onFilterChange={handleFilterChange} />
      
      <div className={styles.postsStats}>
        Показано: {filteredPosts.length} из {allPosts.length} постов
        {filterMinLength > 0 && ` (минимальная длина: ${filterMinLength})`}
      </div>
      
      <div className={styles.postsList}>
        {filteredPosts.map(post => (
          <Link to={`/posts/${post.id}`} key={post.id} className={styles.postCard}>
            <h3>{post.title}</h3>
            <p>{post.body.slice(0, 100)}...</p>
            <div className={styles.postMeta}>
              <span>Автор: Пользователь {post.userId}</span>
              <span>Длина: {post.title.length}</span>
              <span>→ Читать</span>
            </div>
          </Link>
        ))}
      </div>
      
      {filteredPosts.length === 0 && (
        <div className={styles.empty}>
          <p>Нет постов с заголовком длиной ≥ {filterMinLength} символов</p>
          <button onClick={() => handleFilterChange(0)} className={styles.resetFilter}>
            Сбросить фильтр
          </button>
        </div>
      )}
    </div>
  );
};