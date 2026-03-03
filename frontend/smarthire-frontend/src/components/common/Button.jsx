import React from "react";

const Button = ({ text, onClick, loading, type = "button" }) => {
  return (
    <button type={type} onClick={onClick} disabled={loading}>
      {loading ? "Please wait..." : text}
    </button>
  );
};

export default Button;