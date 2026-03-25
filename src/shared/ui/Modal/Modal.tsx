import type { ReactNode } from 'react';
import { createContext, useContext, useEffect } from 'react';
import ReactDOM from 'react-dom';
import styles from './Modal.module.css';

interface ModalContextType {
  isOpen: boolean;
  onClose: () => void;
}


const ModalContext = createContext<ModalContextType | undefined>(undefined);

// Хук для доступа к контексту
const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('Modal components must be used within Modal');
  }
  return context;
};

// 2. Главный компонент Modal
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

export const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  // Блокируем прокрутку страницы
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // Рендерим через Portal
  return ReactDOM.createPortal(
    <ModalContext.Provider value={{ isOpen, onClose }}>
      <div className={styles.overlay} onClick={onClose}>
        <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
          {children}
        </div>
      </div>
    </ModalContext.Provider>,
    document.body
  );
};

// 3. Подкомпонент Header
Modal.Header = ({ children }: { children: ReactNode }) => {
  const { onClose } = useModal();
  
  return (
    <div className={styles.header}>
      <h2 className={styles.title}>{children}</h2>
      <button className={styles.closeButton} onClick={onClose}>
        ×
      </button>
    </div>
  );
};

// 4. Подкомпонент Body
Modal.Body = ({ children }: { children: ReactNode }) => {
  return (
    <div className={styles.content}>
      {children}
    </div>
  );
};

// 5. Подкомпонент Footer
Modal.Footer = ({ children }: { children: ReactNode }) => {
  return (
    <div className={styles.footer}>
      {children}
    </div>
  );
};

// Стили
// const overlayStyle: React.CSSProperties = {
//   position: 'fixed',
//   top: 0,
//   left: 0,
//   right: 0,
//   bottom: 0,
//   backgroundColor: 'rgba(0, 0, 0, 0.5)',
//   display: 'flex',
//   justifyContent: 'center',
//   alignItems: 'center',
//   zIndex: 1000
// };

// const modalStyle: React.CSSProperties = {
//   backgroundColor: 'white',
//   borderRadius: '8px',
//   padding: '20px',
//   maxWidth: '500px',
//   width: '90%',
//   maxHeight: '80vh',
//   overflow: 'auto',
//   boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
// };

// const headerStyle: React.CSSProperties = {
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center',
//   marginBottom: '20px',
//   paddingBottom: '10px',
//   borderBottom: '1px solid #eee',
//   color: '#000'
// };

// const closeButtonStyle: React.CSSProperties = {
//   background: 'none',
//   border: 'none',
//   fontSize: '24px',
//   cursor: 'pointer',
//   padding: '0 8px',
//   color: '#000'
// };

// const contentStyle: React.CSSProperties = {
//   lineHeight: '1.6',
//   color: '#000'
// };