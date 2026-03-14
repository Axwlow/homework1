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
  
  const styles = {
    primary: {
      backgroundColor: '#4a90e2',
      color: 'white',
      border: 'none'
    },
    secondary: {
      backgroundColor: 'transparent',
      color: '#4a90e2',
      border: '1px solid #4a90e2'
    }
  };

  return (
    <button 
      onClick={onClick}
      style={{
        padding: '10px 20px',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '16px',
        ...styles[variant]
      }}
    >
      {children}
    </button>
  );
};