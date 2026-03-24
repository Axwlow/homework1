import type { ComponentType } from 'react';

// HOC - принимает компонент, возвращает компонент с загрузкой
export const withLoading = <P extends object>(
  Component: ComponentType<P>,
  LoadingComponent?: ComponentType
) => {
  // Возвращаем новый компонент
  return (props: P & { isLoading?: boolean }) => {
    const { isLoading = false, ...restProps } = props;
    
    // Если загрузка - показываем спиннер или текст
    if (isLoading) {
      if (LoadingComponent) {
        return <LoadingComponent />;
      }
      return (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          ⏳ Загрузка постов...
        </div>
      );
    }
    
    // Если не загрузка - показываем компонент
    return <Component {...(restProps as P)} />;
  };
};