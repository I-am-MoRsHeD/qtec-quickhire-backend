import { model, Schema } from "mongoose";
import { IJob, TCategory, TCompany } from "./jobs.interface";


const jobSchema = new Schema<IJob>({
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
        enum: Object.values(TCompany),
    },
    location: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        enum: Object.values(TCategory),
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


export const Job = model<IJob>("Job", jobSchema);