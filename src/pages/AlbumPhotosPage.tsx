// albums/:id/photos

import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { api } from '../shared/api/jsonPlaceholder';
import type { Photo } from '../shared/api/jsonPlaceholder';
import styles from './Pages.module.css';

export const AlbumPhotosPage = () => {
  const { id } = useParams();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getPhotosByAlbumId(Number(id)).then(data => {
      setPhotos(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className={styles.loading}>Загрузка фото...</div>;

  return (
    <div className={styles.page}>
      <Link to={`/users/${photos[0]?.userId}/albums`} className={styles.backLink}>
        ← Назад к альбомам
      </Link>
      <h1>Фото альбома #{id}</h1>
      <div className={styles.photosGrid}>
        {photos.map(photo => (
          <div key={photo.id} className={styles.photoCard}>
            <img src={photo.thumbnailUrl} alt={photo.title} />
            <p>{photo.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};