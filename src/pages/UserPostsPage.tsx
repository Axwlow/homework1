// users/:id/posts

import { useParams, Link } from 'react-router-dom';
import { usePosts } from '../features/PostList/model/hooks/usePosts';
import { UserTabs } from '../widgets/UserTabs/UserTabs';
import styles from './Pages.module.css';

export const UserPostsPage = () => {
  const { id } = useParams();
  const { posts, loading, error } = usePosts({ userId: Number(id) });

  if (loading) return <div className={styles.loading}>Загрузка постов...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.page}>
      <UserTabs userId={Number(id)} activeTab="posts" />
      <h1>Посты пользователя #{id}</h1>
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