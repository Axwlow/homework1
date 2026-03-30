import /*React, */ { type ReactNode } from 'react';
import styles from './ItemList.module.css';

interface ItemListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  keyExtractor: (item: T) => string | number;
  emptyMessage?: string;
  isLoading?: boolean;
  loadingComponent?: ReactNode;
  className?: string;
}

export function ItemList<T>({
  items,
  renderItem,
  keyExtractor,
  emptyMessage = 'Список пуст',
  isLoading = false,
  loadingComponent,
  className = '',
}: ItemListProps<T>) {
  if (isLoading) {
    return loadingComponent ? (
      <>{loadingComponent}</>
    ) : (
      <div className={styles.loading}>Загрузка...</div>
    );
  }

  if (items.length === 0) {
    return <div className={styles.empty}>{emptyMessage}</div>;
  }

  return (
    <div className={`${styles.list} ${className}`}>
      {items.map((item, index) => (
        <div key={keyExtractor(item)} className={styles.item}>
          {renderItem(item, index)}
        </div>
      ))}
    </div>
  );
}