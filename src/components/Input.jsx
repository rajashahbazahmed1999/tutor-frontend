import React from 'react';

const Input = ({ id, label, type = "text", className = "", ...props }) => {
  return (
    <div className="relative">
      <input
        id={id}
        type={type}
        className={`
          peer w-full px-4 py-3 bg-glass-white/10 text-text-primary border border-border 
          rounded-xl focus:outline-none focus:ring-2 focus:ring-primary 
          transition-all duration-300 placeholder-transparent
          ${className}
        `}
        placeholder={label}
        {...props}
      />
      <label
        htmlFor={id}
        className="
          absolute left-4 -top-2.5 px-1 bg-theme-bg text-sm text-text-secondary
          transition-all duration-300 ease-in-out
          peer-placeholder-shown:top-3.5 peer-placeholder-shown:left-4 peer-placeholder-shown:text-base 
          peer-focus:-top-2.5 peer-focus:left-4 peer-focus:text-sm peer-focus:text-primary
        "
      >
        {label}
      </label>
    </div>
  );
};

export default Input;
