"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobValidation = void 0;
const zod_1 = require("zod");
const jobs_interface_1 = require("./jobs.interface");
const createJobValidationSchema = zod_1.z.object({
    title: zod_1.z
        .string({ error: "Job title is required" })
        .trim()
        .min(3, "Title must be at least 3 characters long")
        .max(100, "Title cannot exceed 100 characters"),
    company: zod_1.z
        .enum(Object.values(jobs_interface_1.TCompany), {
        message: "Please select a valid job category"
    }),
    location: zod_1.z
        .string({ error: "Location is required" })
        .trim()
        .min(2, "Location must be at least 2 characters long"),
    category: zod_1.z
        .enum(Object.values(jobs_interface_1.TCategory), {
        message: "Please select a valid job category"
    }),
    description: zod_1.z
        .string({ error: "Description is required" })
        .trim()
        .min(10, "Description should be at least 10 characters to be helpful")
        .max(5000, "Description is too long (max 5000 characters)"),
});
exports.JobValidation = {
    createJobValidationSchema,
};
