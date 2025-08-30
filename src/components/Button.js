import React from 'react';

// This is our truly reusable Button component.
// It accepts an onClick handler, children (text or an icon), and a className.
function Button({ onClick, children, className = '', type = 'button' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      // Combines a base 'btn' class with any specific class passed in.
      className={`btn ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
