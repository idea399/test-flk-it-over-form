import { z } from "zod";

export const applicantSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required")
    .min(2, "First name must be at least 2 characters"),
  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required")
    .min(2, "Last name must be at least 2 characters"),
  mobile: z
    .string()
    .trim()
    .min(1, "Mobile number is required")
    .refine(
      (val) => val.replace(/\D/g, "").length >= 10,
      "Please enter a valid mobile number (min 10 digits)"
    ),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  isPrimary: z.boolean(),
});

export const formSchema = z
  .object({
    applicants: z
      .array(applicantSchema)
      .min(1, "At least one applicant is required"),
  })
  .refine(
    (data) => data.applicants.filter((a) => a.isPrimary).length === 1,
    { message: "Exactly one primary applicant must be selected", path: ["applicants"] }
  );

export type Applicant = z.infer<typeof applicantSchema>;
export type FormData = z.infer<typeof formSchema>;

export const DEFAULT_APPLICANT: Applicant = {
  firstName: "",
  lastName: "",
  mobile: "",
  email: "",
  isPrimary: false,
};

