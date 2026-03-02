"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationValidation = void 0;
const zod_1 = require("zod");
const createApplicationValidationSchema = zod_1.z.object({
    job_id: zod_1.z.string({ error: "Job ID is required" })
        .refine((val) => {
        return /^[0-9a-fA-F]{24}$/.test(val);
    }, { message: "Invalid Job ID format" }),
    name: zod_1.z.string().min(2, "Name is too short").trim(),
    email: zod_1.z.email("Invalid email address").trim(),
    resume_link: zod_1.z.url("Resume link must be a valid URL (e.g., https://...)"),
    cover_note: zod_1.z.string().min(10, "Cover note should be at least 10 characters").trim(),
});
exports.ApplicationValidation = {
    createApplicationValidationSchema
};
