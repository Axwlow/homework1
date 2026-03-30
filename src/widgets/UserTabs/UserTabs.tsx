// навигация

import { NavLink } from 'react-router-dom';
import styles from './UserTabs.module.css';

interface UserTabsProps {
  userId: number;
  activeTab?: 'posts' | 'albums' | 'todos';
}

export const UserTabs = ({ userId, activeTab }: UserTabsProps) => {
  return (
    <div className={styles.tabs}>
      <NavLink
        to={`/users/${userId}/posts`}
        className={({ isActive }) => 
          `${styles.tab} ${isActive || activeTab === 'posts' ? styles.active : ''}`
        }
      >
        📝 Посты
      </NavLink>
      <NavLink
        to={`/users/${userId}/albums`}
        className={({ isActive }) => 
          `${styles.tab} ${isActive || activeTab === 'albums' ? styles.active : ''}`
        }
      >
        🖼️ Альбомы
      </NavLink>
      <NavLink
        to={`/users/${userId}/todos`}
        className={({ isActive }) => 
          `${styles.tab} ${isActive || activeTab === 'todos' ? styles.active : ''}`
        }
      >
        ✅ Задачи
      </NavLink>
    </div>
  );
};