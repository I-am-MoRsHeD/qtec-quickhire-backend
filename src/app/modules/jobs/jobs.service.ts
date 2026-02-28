import { QueryBuilder } from "../../utils/QueryBuilder";
import { jobSearchableFields } from "./jobs.constant";
import { IJob } from "./jobs.interface";
import { Job } from "./jobs.model";


const createJobIntoDB = async (payload: IJob) => {
    const lastJob = await Job.findOne({}, { id: 1 }).sort({ id: -1 });

    const nextId = lastJob ? lastJob.id + 1 : 1;

    const jobData = {
        ...payload,
        id: nextId
    };

    const result = await Job.create(jobData);
    return result;
};

const getAllJobsFromDB = async (query: Record<string, string>) => {
    const jobQuery = new QueryBuilder(Job.find(), query)
        .search(jobSearchableFields)
        .filter()
        .sort()
        .paginate();

    const [result, meta] = await Promise.all([
        jobQuery.modelQuery,
        jobQuery.getMeta()
    ]);

    return {
        meta,
        result,
    };
};

const getSingleJobFromDB = async (id: string) => {
    const result = await Job.findOne({ id: Number(id) });
    return result;
};

const deleteJobFromDB = async (id: string) => {
    const result = await Job.findOneAndDelete({ id: Number(id) });
    return result;
};

export const JobServices = {
    createJobIntoDB,
    getAllJobsFromDB,
    getSingleJobFromDB,
    deleteJobFromDB,
};