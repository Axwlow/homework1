// import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './UserTabs.module.css';

interface UserTabsProps {
  userId: number;
  activeTab?: 'posts' | 'albums' | 'todos';
}

type TabItem = {
  path: string;
  label: string;
  icon: string;
};

export const UserTabs = ({ userId, activeTab }: UserTabsProps) => {
  const tabs: TabItem[] = [
    { path: `/users/${userId}/posts`, label: 'Посты', icon: '📝' },
    { path: `/users/${userId}/albums`, label: 'Альбомы', icon: '🖼️' },
    { path: `/users/${userId}/todos`, label: 'Задачи', icon: '✅' },
  ];

  return (
    <div className={styles.tabs}>
      {tabs.map((tab) => (
        <NavLink
          key={tab.path}
          to={tab.path}
          className={({ isActive }) =>
            `${styles.tab} ${isActive || activeTab === tab.label.toLowerCase() ? styles.active : ''}`
          }
        >
          {tab.icon} {tab.label}
        </NavLink>
      ))}
    </div>
  );
};