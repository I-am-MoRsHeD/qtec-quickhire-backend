import { QueryBuilder } from "../../utils/QueryBuilder";
import { jobSearchableFields } from "./jobs.constant";
import { IJob } from "./jobs.interface";
import { Job } from "./jobs.model";


const createJobIntoDB = async (payload: IJob) => {
    const result = await Job.create(payload);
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