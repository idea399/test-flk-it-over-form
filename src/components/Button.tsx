interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outlined";
  children: React.ReactNode;
}

export function Button({
  variant = "default",
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    "w-full py-3 font-medium rounded-lg transition-colors flex items-center justify-center gap-2";

  const variantStyles = {
    default:
      "bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-300",
    outlined:
      "bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50 disabled:opacity-50",
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}

