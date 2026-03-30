import { useParams } from 'react-router-dom';
import { useGetTodosByUserIdQuery, useUpdateTodoMutation } from '../entities/todo/api/todosApi';
import { UserTabs } from '../widgets/UserTabs/UserTabs';
import styles from './Pages.module.css';

export const UserTodosPage = () => {
  const { id } = useParams();
  const userId = Number(id);
  
  const { data: todos = [], isLoading, isError } = useGetTodosByUserIdQuery(userId);
  const [updateTodo] = useUpdateTodoMutation();

  const toggleTodo = async (todoId: number, completed: boolean) => {
    try {
      await updateTodo({ id: todoId, completed: !completed });
    } catch (err) {
      console.error('Ошибка обновления задачи:', err);
    }
  };

  if (isLoading) return <div className={styles.loading}>Загрузка задач...</div>;
  if (isError) return <div className={styles.error}>Ошибка загрузки задач</div>;

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className={styles.page}>
      <UserTabs userId={userId} activeTab="todos" />
      <h1>Задачи пользователя #{userId}</h1>
      <div className={styles.todosStats}>
        Выполнено: {completedCount} / {todos.length}
      </div>
      <div className={styles.todosList}>
        {todos.map(todo => (
          <div 
            key={todo.id} 
            className={`${styles.todoItem} ${todo.completed ? styles.completed : ''}`}
            onClick={() => toggleTodo(todo.id, todo.completed)}
          >
            <input type="checkbox" checked={todo.completed} readOnly />
            <span>{todo.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};