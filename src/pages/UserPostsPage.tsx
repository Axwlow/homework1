import { useParams, Link } from 'react-router-dom';
import { useGetPostsByUserIdQuery } from '../entities/post/api/postsApi';
import { UserTabs } from '../widgets/UserTabs/UserTabs';
import styles from './Pages.module.css';

export const UserPostsPage = () => {
  const { id } = useParams();
  const userId = Number(id);
  
  const { data: posts = [], isLoading, isError } = useGetPostsByUserIdQuery(userId);

  if (isLoading) return <div className={styles.loading}>Загрузка постов...</div>;
  if (isError) return <div className={styles.error}>Ошибка загрузки постов</div>;

  return (
    <div className={styles.page}>
      <UserTabs userId={userId} activeTab="posts" />
      <h1>Посты пользователя #{userId}</h1>
      <div className={styles.postsList}>
        {posts.map(post => (
          <Link to={`/posts/${post.id}`} key={post.id} className={styles.postCard}>
            <h3>{post.title}</h3>
            <p>{post.body.slice(0, 100)}...</p>
          </Link>
        ))}
      </div>
    </div>
  );
};