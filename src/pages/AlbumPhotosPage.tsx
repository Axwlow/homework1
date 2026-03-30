import { useParams, Link } from 'react-router-dom';
import { useGetPhotosByAlbumIdQuery } from '../entities/album/api/albumsApi';
import styles from './Pages.module.css';

export const AlbumPhotosPage = () => {
  const { id } = useParams();
  const albumId = Number(id);
  
  const { data: photos = [], isLoading, isError } = useGetPhotosByAlbumIdQuery(albumId);

  if (isLoading) return <div className={styles.loading}>Загрузка фото...</div>;
  if (isError) return <div className={styles.error}>Ошибка загрузки фото</div>;

  return (
    <div className={styles.page}>
      <Link to={`/users/${photos[0]?.userId}/albums`} className={styles.backLink}>
        ← Назад к альбомам
      </Link>
      <h1>Фото альбома #{albumId}</h1>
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