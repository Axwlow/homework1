import type { ReactNode } from 'react';
import { useTheme } from '../lib/theme';
import { Header } from '../../widgets/LayoutHeader';
import { Footer } from '../../widgets/LayoutFooter';
import styles from './MainLayout.module.css';

interface MainLayoutProps {
  children: ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  const { theme } = useTheme();

  const layoutClass = `${styles.layout} ${
    theme === 'light' ? styles.layoutLight : styles.layoutDark
  }`;

  return (
    <div className={layoutClass}>
      <Header />
      <main className={styles.main}>
        <div className={styles.contentWrapper}>
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
};