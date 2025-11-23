import { motion } from 'framer-motion';

const FloatingButton = ({ onClick, icon = "➕", label = "Create" }) => {
  return (
    <motion.button
      style={styles.fab}
      onClick={onClick}
      whileHover={{ 
        scale: 1.15,
        rotate: 90,
        boxShadow: "0 0 40px rgba(0, 191, 255, 0.8)"
      }}
      whileTap={{ scale: 0.9 }}
      animate={{
        y: [0, -10, 0],
        boxShadow: [
          "0 10px 30px rgba(0, 191, 255, 0.4)",
          "0 15px 40px rgba(236, 72, 153, 0.6)",
          "0 10px 30px rgba(0, 191, 255, 0.4)"
        ]
      }}
      transition={{
        y: { duration: 2, repeat: Infinity },
        boxShadow: { duration: 2, repeat: Infinity }
      }}
      title={label}
    >
      <motion.span
        animate={{ rotate: [0, 180, 360] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      >
        {icon}
      </motion.span>
    </motion.button>
  );
};

const styles = {
  fab: {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #00bfff, #ec4899)',
    border: 'none',
    color: 'white',
    fontSize: '24px',
    cursor: 'pointer',
    zIndex: 999,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 10px 30px rgba(0, 191, 255, 0.4)'
  }
};

export default FloatingButton;
