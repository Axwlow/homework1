import /*React,*/ { type ReactNode, createContext, useContext, useEffect, /*type MouseEventHandler */} from 'react';
import ReactDOM from 'react-dom';
import styles from './Modal.module.css';

interface ModalContextType {
  isOpen: boolean;
  onClose: () => void;
}

const ModalContext = createContext<ModalContextType | null>(null);

const useModal = (): ModalContextType => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('Modal components must be used within Modal');
  }
  return context;
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

export const Modal = ({ isOpen, onClose, children }: ModalProps) => {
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

interface ModalHeaderProps {
  children: ReactNode;
}

Modal.Header = ({ children }: ModalHeaderProps) => {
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

interface ModalBodyProps {
  children: ReactNode;
}

Modal.Body = ({ children }: ModalBodyProps) => {
  return <div className={styles.content}>{children}</div>;
};

interface ModalFooterProps {
  children: ReactNode;
}

Modal.Footer = ({ children }: ModalFooterProps) => {
  return <div className={styles.footer}>{children}</div>;
};