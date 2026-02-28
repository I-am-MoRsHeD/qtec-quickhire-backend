import { Types } from "mongoose";


export interface IApplications {
    id: number;
    job_id: Types.ObjectId;
    name: string;
    email: string;
    resume_link: string;
    cover_note: string;
};