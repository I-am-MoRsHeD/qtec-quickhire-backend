import { model, Schema } from "mongoose";
import { IApplications } from "./applications.interface";

const applicationSchema = new Schema<IApplications>({
    id: {
        type: Number,
        unique: true
    },
    job_id: {
        type: Schema.Types.ObjectId,
        ref: "Job",
        required: true,
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    resume_link: {
        type: String,
        required: true,
    },
    cover_note: {
        type: String,
        required: true,
    }
}, {
    timestamps: true,
    versionKey: false
});

export const Application = model<IApplications>("Application", applicationSchema);