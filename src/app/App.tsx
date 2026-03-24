import { useState, useCallback } from 'react';
import { ThemeProvider } from '../shared/lib/theme';
import { MainLayout } from '../shared/layouts/MainLayout';
import { PostList } from '../widgets/PostList';
import { PostLengthFilter } from '../features/PostLengthFilter/lib/ui/PostLengthFilter';
import { ThemeSwitcher } from '../features/ThemeSwitcher/ui/ThemeSwitcher';
import { Button } from '../shared/ui/Button/Button';
import { Modal } from '../shared/ui/Modal/Modal';
import { withLoading } from '../shared/lib/hoc/withLoading';
import { mockPosts } from '../shared/lib/mocks/posts'; // импорт из моков

// Оборачиваем PostList в HOC withLoading
const PostListWithLoading = withLoading(PostList);

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [minTitleLength, setMinTitleLength] = useState(0);
  // Убираем isLoading - он теперь не нужен на уровне App

  const handleFilterChange = useCallback((length: number) => {
    setMinTitleLength(length);
  }, []);

  return (
    <ThemeProvider>
      <MainLayout>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px' 
        }}>
          <Button onClick={() => setIsModalOpen(true)} variant="secondary">
            ℹ️ О проекте
          </Button>
          <ThemeSwitcher />
        </div>
        
        <PostLengthFilter onFilterChange={handleFilterChange} />
        
        {/* isLoading={false} - теперь загрузка не на глобальном уровне */}
        <PostListWithLoading 
          posts={mockPosts}
          minTitleLength={minTitleLength}
          isLoading={false}
        />

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <Modal.Header>О проекте</Modal.Header>
          <Modal.Body>
            <p>Это учебный проект на React + TypeScript.</p>
            <p>Что реализовано:</p>
            <ul>
              <li>Compound Components (Modal)</li>
              <li>HOC withLoading</li>
              <li>Комментарии с кнопкой "Показать все"</li>
              <li>Загрузка комментариев при нажатии</li>
              <li>Фильтрация по длине заголовка</li>
              <li>Оптимизации: useMemo, useCallback</li>
            </ul>
          </Modal.Body>
          <Modal.Footer>
            <Button onClick={() => setIsModalOpen(false)}>
              Закрыть
            </Button>
          </Modal.Footer>
        </Modal>
      </MainLayout>
    </ThemeProvider>
  );
}

export default App;