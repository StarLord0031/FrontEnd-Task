import React from "react";

const Button = ({
  children,
  bgColor = "bg-yellow-400",
  textColor = "text-black",
  padding = "px-6 py-3",
  rounded = "rounded-[10px]",
  className = "",
  ...props
}) => {
  return (
    <button
      className={`${bgColor} ${textColor} ${padding} ${rounded} font-medium text-lg shadow-md transition-all border-none duration-200 hover:opacity-90 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
