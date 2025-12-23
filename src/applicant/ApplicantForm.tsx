import { useForm, useFieldArray, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema, DEFAULT_APPLICANT, type FormData } from "./schema";
import { ApplicantCard } from "./ApplicantCard";
import { ValidationSummary } from "./ValidationSummary";
import { Button } from "../components/Button";
import { PlusIcon } from "../components/icons/PlusIcon";

export function ApplicantForm() {
  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting, isValid, isDirty },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      applicants: [{ ...DEFAULT_APPLICANT, isPrimary: true }],
    },
    mode: "onBlur",
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "applicants",
  });

  const applicants = useWatch({ control, name: "applicants" });

  // Handler to set a specific applicant as primary (and unset others)
  const handleSetPrimary = (primaryIndex: number) => {
    const updatedApplicants = applicants.map((applicant, index) => ({
      ...applicant,
      isPrimary: index === primaryIndex,
    }));
    setValue("applicants", updatedApplicants);
  };

  // Handler to remove an applicant
  const handleRemove = (indexToRemove: number) => {
    if (applicants.length <= 1) return;

    const removingPrimary = applicants[indexToRemove]?.isPrimary;

    // If removing primary, assign to first OTHER applicant before removal
    if (removingPrimary) {
      const newPrimaryIndex = indexToRemove === 0 ? 1 : 0;
      setValue(`applicants.${newPrimaryIndex}.isPrimary`, true);
    }

    // Use useFieldArray's remove - properly cleans up errors
    remove(indexToRemove);
  };

  // Handler to add a new applicant
  const handleAddApplicant = () => {
    append({ ...DEFAULT_APPLICANT, isPrimary: false });
  };

  // Form submission handler
  const onSubmit = (data: FormData) => {
    console.log("Form submitted successfully:", data);
    alert(
      `Form submitted!\n\n${data.applicants
        .map(
          (a, i) =>
            `#${i + 1}. ${a.firstName} ${a.lastName}${a.isPrimary ? " (Primary)" : ""}`
        )
        .join("\n")}`
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-32">
      {/* Main Content */}
      <div className="max-w-3xl mx-auto py-8 px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Applicant Registration
          </h1>
          <p className="text-gray-600">
            Please provide details for all applicants. At least one applicant is
            required, and exactly one must be designated as primary.
          </p>
        </div>

        {/* Form */}
        <form id="applicant-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Applicant Cards */}
          <div className="space-y-4">
            {fields.map((field, index) => (
              <ApplicantCard
                key={field.id}
                index={index}
                control={control}
                register={register}
                errors={errors}
                onRemove={() => handleRemove(index)}
                onSetPrimary={() => handleSetPrimary(index)}
                canRemove={fields.length > 1}
                isPrimary={applicants[index]?.isPrimary ?? false}
              />
            ))}
          </div>

          {/* Add Applicant Button */}
          <Button type="button" variant="outlined" onClick={handleAddApplicant}>
            <PlusIcon />
            Add Another Applicant
          </Button>
        </form>
      </div>

      {/* Fixed Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-3xl mx-auto px-4 py-4">
          {/* Validation Summary */}
          <div className="mb-3 text-center">
            <ValidationSummary
              errors={errors}
              isValid={isValid}
              isDirty={isDirty}
            />
          </div>

          {/* Submit Button */}
          <Button type="submit" form="applicant-form" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </Button>
        </div>
      </div>
    </div>
  );
}
