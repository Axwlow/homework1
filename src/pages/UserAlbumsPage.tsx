// users/:id/albums

import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { api } from '../shared/api/jsonPlaceholder';
import type { Album } from '../shared/api/jsonPlaceholder';
import { UserTabs } from '../widgets/UserTabs/UserTabs';
import styles from './Pages.module.css';

export const UserAlbumsPage = () => {
  const { id } = useParams();
  const [albums, setAlbums] = useState<Album[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getAlbumsByUserId(Number(id)).then(data => {
      setAlbums(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className={styles.loading}>Загрузка альбомов...</div>;

  return (
    <div className={styles.page}>
      <UserTabs userId={Number(id)} activeTab="albums" />
      <h1>Альбомы пользователя #{id}</h1>
      <div className={styles.albumsGrid}>
        {albums.map(album => (
          <Link to={`/albums/${album.id}/photos`} key={album.id} className={styles.albumCard}>
            <div className={styles.albumIcon}>📁</div>
            <h3>{album.title}</h3>
            <span>→ {album.id} фото</span>
          </Link>
        ))}
      </div>
    </div>
  );
};