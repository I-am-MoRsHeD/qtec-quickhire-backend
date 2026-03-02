"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Job = void 0;
const mongoose_1 = require("mongoose");
const jobs_interface_1 = require("./jobs.interface");
const jobSchema = new mongoose_1.Schema({
    id: {
        type: Number,
        required: true,
        unique: true,
    },
    title: {
        type: String,
        required: true,
    },
    company: {
        type: String,
        enum: Object.values(jobs_interface_1.TCompany),
    },
    location: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        enum: Object.values(jobs_interface_1.TCategory),
    },
    type: {
        type: String,
        required: true,
        default: "FULLTIME"
    },
    description: {
        type: String,
        required: true,
    },
}, {
    versionKey: false,
    timestamps: true
});
exports.Job = (0, mongoose_1.model)("Job", jobSchema);
