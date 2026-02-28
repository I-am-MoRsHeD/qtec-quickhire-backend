import { z } from "zod";

const createApplicationValidationSchema = z.object({
    job_id: z.string({ error: "Job ID is required" })
        .refine((val) => {
            return /^[0-9a-fA-F]{24}$/.test(val);
        }, { message: "Invalid Job ID format" }),

    name: z.string().min(2, "Name is too short").trim(),

    email: z.email("Invalid email address").trim(),

    resume_link: z.url("Resume link must be a valid URL (e.g., https://...)"),

    cover_note: z.string().min(10, "Cover note should be at least 10 characters").trim(),
});

export const ApplicationValidation = {
    createApplicationValidationSchema
};