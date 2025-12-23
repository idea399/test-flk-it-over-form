import { forwardRef, useId } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", ...props }, ref) => {
    const id = useId();
    const errorId = `${id}-error`;

    return (
      <div className="flex flex-col gap-1">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          {label}
        </label>
        <input
          ref={ref}
          id={id}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            error
              ? "border-red-500 focus:ring-red-500"
              : "border-gray-300"
          } ${className}`}
          {...props}
        />
        {/* Fixed height error container to prevent layout shift */}
        <p
          id={errorId}
          className={`text-sm h-5 ${error ? "text-red-600" : "text-transparent"}`}
          role={error ? "alert" : undefined}
        >
          {error || "\u00A0"}{/* non-breaking space */}
        </p>
      </div>
    );
  }
);

Input.displayName = "Input";

