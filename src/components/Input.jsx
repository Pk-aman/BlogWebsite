import React, { useId } from "react";

const Input = React.forwardRef(function Input(
  { label, type = "text", placeholder = "", className = "", ...props },
  ref
) {
  const id = useId();
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="inline-block mb-1 pl-1 mr-2">
          {label}
        </label>
      )}
      <input
        type={type}
        className={` px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border ${className}`}
        ref={ref}
        {...props}
        id={id}
        placeholder={placeholder}
      />
    </div>
  );
});

export default Input;
