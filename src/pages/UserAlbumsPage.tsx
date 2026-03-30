import { useParams, Link } from 'react-router-dom';
import { useGetAlbumsByUserIdQuery } from '../entities/album/api/albumsApi';
import { UserTabs } from '../widgets/UserTabs/UserTabs';
import styles from './Pages.module.css';

export const UserAlbumsPage = () => {
  const { id } = useParams();
  const userId = Number(id);
  
  const { data: albums = [], isLoading, isError } = useGetAlbumsByUserIdQuery(userId);

  if (isLoading) return <div className={styles.loading}>Загрузка альбомов...</div>;
  if (isError) return <div className={styles.error}>Ошибка загрузки альбомов</div>;

  return (
    <div className={styles.page}>
      <UserTabs userId={userId} activeTab="albums" />
      <h1>Альбомы пользователя #{userId}</h1>
      <div className={styles.albumsGrid}>
        {albums.map(album => (
          <Link to={`/albums/${album.id}/photos`} key={album.id} className={styles.albumCard}>
            <div className={styles.albumIcon}>📁</div>
            <h3>{album.title}</h3>
            <span>→ Открыть</span>
          </Link>
        ))}
      </div>
    </div>
  );
};