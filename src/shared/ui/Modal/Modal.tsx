import { useEffect } from 'react';
import type { ReactNode } from 'react';
import ReactDOM from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
}

export const Modal = ({ isOpen, onClose, children, title }: ModalProps) => {
  // Блокируем прокрутку страницы, когда модалка открыта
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

  // Если модалка закрыта - не рендерим ничего
  if (!isOpen) return null;

  // Используем React Portal для рендера в body
  return ReactDOM.createPortal(
    <div style={overlayStyle} onClick={onClose}>
      <div 
        style={modalStyle} 
        onClick={(e) => e.stopPropagation()} // Чтобы клик внутри не закрывал
      >
        <div style={headerStyle}>
          <h2 style={{ margin: 0 }}>{title || 'О проекте'}</h2>
          <button 
            onClick={onClose}
            style={closeButtonStyle}
          >
            ×
          </button>
        </div>
        <div style={contentStyle}>
          {children}
        </div>
      </div>
    </div>,
    document.body // Рендерим прямо в body
  );
};

// Стили
const overlayStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 1000
};

const modalStyle: React.CSSProperties = {
  backgroundColor: 'white',
  borderRadius: '8px',
  padding: '20px',
  maxWidth: '500px',
  width: '90%',
  maxHeight: '80vh',
  overflow: 'auto',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
};

const headerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '20px',
  paddingBottom: '10px',
  borderBottom: '1px solid #eee',
  color: '#000'
};

const closeButtonStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  fontSize: '24px',
  cursor: 'pointer',
  padding: '0 8px',
  color: '#000'
};

const contentStyle: React.CSSProperties = {
  lineHeight: '1.6',
  color: '#000'
};