// src/shared/layouts/MainLayout.tsx

import { Header } from '../../widgets/LayoutHeader';
import { Footer } from '../../widgets/LayoutFooter';

interface MainLayoutProps {
  children: React.ReactNode; 
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh' 
    }}>
      <Header />
      <main style={{ flex: 1, padding: '20px' }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};