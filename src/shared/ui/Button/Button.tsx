import styles from './Button.module.css';


interface ButtonProps {
  children: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

export const Button = ({ 
  children, 
  onClick, 
  variant = 'primary' 
}: ButtonProps) => {
  
const buttonClass = `${styles.button} ${styles[variant]}`;


  // const styles = {
  //   primary: {
  //     backgroundColor: '#4a90e2',
  //     color: 'white',
  //     border: 'none'
  //   },
  //   secondary: {
  //     backgroundColor: 'transparent',
  //     color: '#4a90e2',
  //     border: '1px solid #4a90e2'
  //   }
  // };

  return (
    <button 
      onClick={onClick}
      className={buttonClass}
    >
      {children}
    </button>
  );
};