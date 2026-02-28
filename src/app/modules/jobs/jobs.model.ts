import { model, Schema } from "mongoose";
import { IJob, TCategory } from "./jobs.interface";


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
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        enum: Object.values(TCategory),
        default: TCategory.FULLTIME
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