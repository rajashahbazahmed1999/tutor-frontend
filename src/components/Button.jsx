import { motion } from "framer-motion";

const buttonVariants = {
  primary: "bg-gradient-to-r from-primary-dark to-secondary text-white",
  secondary: "bg-glass-white text-text-primary border border-transparent hover:border-primary",
  danger: "bg-red-500/80 text-white backdrop-blur-sm border border-red-500/50",
};

const Button = ({
  variant = "primary",
  children,
  className = "",
  ...props
}) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.95 }}
      className={`
        px-6 py-3 rounded-xl font-semibold transition-all duration-300 ease-in-out
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-theme-bg focus:ring-primary
        shadow-md hover:shadow-lg
        ${buttonVariants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
