import { useState, useCallback, useEffect } from 'react';
import styles from './PostLengthFilter.module.css';

interface PostLengthFilterProps {
  onFilterChange: (minLength: number) => void;
  initialValue?: number;
}

export const PostLengthFilter = ({ 
  onFilterChange, 
  initialValue = 0 
}: PostLengthFilterProps) => {
  const [minLength, setMinLength] = useState(initialValue);

  // useCallback - мемоизируем функцию
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0;
    setMinLength(value);
  }, []);

  // useEffect - вызываем onFilterChange при изменении minLength
  useEffect(() => {
    onFilterChange(minLength);
  }, [minLength, onFilterChange]);

  return (
    <div className={styles.filter}>
      <label className={styles.label}>
        Минимальная длина заголовка:
        <input
          type="number"
          min="0"
          value={minLength}
          onChange={handleChange}
          className={styles.input}
        />
        <span className={styles.hint}>(символов)</span>
      </label>
      <p className={styles.info}>
        Показываются посты с заголовком длиной ≥ {minLength}
      </p>
    </div>
  );
};