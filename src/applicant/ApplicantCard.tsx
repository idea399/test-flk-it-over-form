import { Controller, type Control, type UseFormRegister, type FieldErrors } from "react-hook-form";
import { Input } from "../components/Input";
import type { FormData } from "./schema";

interface ApplicantCardProps {
  index: number;
  control: Control<FormData>;
  register: UseFormRegister<FormData>;
  errors: FieldErrors<FormData>;
  onRemove: () => void;
  onSetPrimary: () => void;
  canRemove: boolean;
  isPrimary: boolean;
}

export function ApplicantCard({
  index,
  control,
  register,
  errors,
  onRemove,
  onSetPrimary,
  canRemove,
  isPrimary,
}: ApplicantCardProps) {
  const applicantErrors = errors.applicants?.[index];

  return (
    <div
      className={`border rounded-lg p-4 bg-white ${
        isPrimary ? "border-blue-500" : "border-gray-200"
      }`}
    >
      {/* Card Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">#{index + 1}</h3>
        <div className="flex items-center gap-3">
          {/* Primary Checkbox */}
          <Controller
            name={`applicants.${index}.isPrimary`}
            control={control}
            render={({ field }) => (
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={field.value}
                  onChange={() => {
                    if (!field.value) {
                      onSetPrimary();
                    }
                    // Prevent unchecking if already primary (must have one primary)
                  }}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Primary</span>
              </label>
            )}
          />

          {/* Remove Button */}
          <button
            type="button"
            onClick={onRemove}
            disabled={!canRemove}
            className={`px-3 py-1 text-sm rounded ${
              canRemove
                ? "text-red-600 hover:bg-red-50 border border-red-200"
                : "text-gray-400 border border-gray-200 cursor-not-allowed"
            }`}
          >
            Remove
          </button>
        </div>
      </div>

      {/* Form Fields Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
        <Input
          label="First Name"
          type="text"
          placeholder="e.g., John"
          error={applicantErrors?.firstName?.message}
          {...register(`applicants.${index}.firstName`)}
        />

        <Input
          label="Last Name"
          type="text"
          placeholder="e.g., Smith"
          error={applicantErrors?.lastName?.message}
          {...register(`applicants.${index}.lastName`)}
        />

        <Input
          label="Mobile Number"
          type="tel"
          placeholder="e.g., +61 400 000 000"
          error={applicantErrors?.mobile?.message}
          {...register(`applicants.${index}.mobile`)}
        />

        <Input
          label="Email"
          type="email"
          placeholder="e.g., john@example.com"
          error={applicantErrors?.email?.message}
          {...register(`applicants.${index}.email`)}
        />
      </div>
    </div>
  );
}
