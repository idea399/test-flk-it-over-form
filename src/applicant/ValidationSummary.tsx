import type { FieldErrors } from "react-hook-form";
import { ErrorIcon } from "../components/icons/ErrorIcon";
import { SuccessIcon } from "../components/icons/SuccessIcon";

interface ValidationSummaryProps<T extends Record<string, unknown>> {
  errors: FieldErrors<T>;
  isValid: boolean;
  isDirty: boolean;
}

function countFieldErrors(errors: FieldErrors<Record<string, unknown>>): number {
  let count = 0;

  // Handle array fields (like applicants)
  for (const value of Object.values(errors)) {
    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (item) {
          count += Object.values(item).filter(Boolean).length;
        }
      });
    } else if (value?.message) {
      count++;
    }
  }

  return count;
}

export function ValidationSummary<T extends Record<string, unknown>>({
  errors,
  isValid,
  isDirty,
}: ValidationSummaryProps<T>) {
  const errorCount = countFieldErrors(errors as FieldErrors<Record<string, unknown>>);

  const getMessage = () => {
    if (errorCount > 0) {
      return `${errorCount} field${errorCount > 1 ? "s" : ""} need${errorCount === 1 ? "s" : ""} attention`;
    }
    if (!isDirty) {
      return "Please fill in all required fields";
    }
    if (isValid) {
      return "All fields are valid. Ready to submit!";
    }
    return "Please complete all required fields";
  };

  const hasErrors = errorCount > 0;
  const isSuccess = errorCount === 0 && isValid && isDirty;

  return (
    <p
      className={`text-sm font-medium ${
        hasErrors
          ? "text-red-600"
          : isSuccess
          ? "text-green-600"
          : "text-gray-500"
      }`}
    >
      {hasErrors && (
        <span className="inline-flex items-center gap-1">
          <ErrorIcon />
          {getMessage()}
        </span>
      )}
      {isSuccess && (
        <span className="inline-flex items-center gap-1">
          <SuccessIcon />
          {getMessage()}
        </span>
      )}
      {!hasErrors && !isSuccess && getMessage()}
    </p>
  );
}

