import React, { useState } from "react";

interface InputFieldProps {
  label?: string;
  placeholder?: string;
  helperText?: string;
  variant?: "outlined" | "filled" | "ghost";
  size?: "sm" | "md" | "lg";
}

const InputField: React.FC<InputFieldProps> = ({
  label = "Username",
  placeholder = "Enter username",
  helperText = "Your username must be unique",
  variant = "outlined",
  size = "md",
}) => {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [disabled, setDisabled] = useState(true); // default disabled like your HTML
  const [loading, setLoading] = useState(false);

  // Tailwind classes for variants
  const variantClasses: Record<string, string> = {
    outlined: "border border-gray-300 rounded focus:border-blue-500",
    filled:
      "border border-transparent rounded bg-gray-100 focus:border-blue-500 focus:bg-indigo-50",
    ghost:
      "border-0 border-b border-gray-300 rounded-none focus:border-blue-500",
  };

  // Tailwind classes for sizes
  const sizeClasses: Record<string, string> = {
    sm: "text-sm px-2 py-1",
    md: "text-base px-3 py-2",
    lg: "text-lg px-4 py-3",
  };

  // Submit handler
  const handleSubmit = () => {
    if (!value.trim()) {
      setError("Please enter a username");
    } else {
      setError("");
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        alert("Form submitted successfully");
      }, 1000);
    }
  };

  return (
    <div className="flex flex-col space-y-4 w-[450px] border-[5px] border-[#29313E] p-6 rounded-lg">
      {/* Toggle Disable Button */}
      <div>
        <button
          type="button"
          onClick={() => setDisabled(!disabled)}
          className="bg-[#29313E] text-white rounded-xl px-4 py-2 text-lg hover:bg-gray-400"
        >
          {disabled ? "Enable Input" : "Disable Input"}
        </button>
      </div>

      {/* Label */}
      {label && <label className="font-bold text-2xl">{label}</label>}

      {/* Input + Submit */}
      <div className="relative flex items-center gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={() => {
            if (!value.trim()) setError("This field is required");
          }}
          placeholder={placeholder}
          disabled={disabled || loading}
          className={`w-64 outline-none ${variantClasses[variant]} ${sizeClasses[size]} ${
            error ? "border-red-500" : ""
          } ${disabled ? "bg-gray-400 opacity-50 cursor-not-allowed" : ""}`}
        />

        <button
          type="button"
          onClick={handleSubmit}
          disabled={disabled || loading}
          className="px-3 py-2 bg-black text-white rounded text-lg hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Submit
        </button>

        {loading && (
          <span className="absolute right-3 top-1/2 h-6 w-6 border-4 border-gray-200 border-t-blue-400 rounded-full animate-spin -translate-y-1/2"></span>
        )}
      </div>

      {/* Helper & Error Messages */}
      {helperText && !error && (
        <p className="text-lg text-gray-500">{helperText}</p>
      )}
      {error && <p className="text-lg text-red-500">{error}</p>}
    </div>
  );
};

export default InputField;
