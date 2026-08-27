import { forwardRef, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, className = "", id, ...rest },
  ref
) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-ink-700">
          {label}{rest.required && <span className="text-rose-500">*</span>}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 ${
          error ? "border-rose-500" : "border-ink-200"
        } ${className}`}
        {...rest}
      />
      {error && <span className="text-xs text-rose-600">{error}</span>}
    </div>
  );
});

Input.displayName = "Input";
export default Input;
