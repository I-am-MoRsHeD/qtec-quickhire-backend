/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { JobServices } from "./jobs.service";



const createJob = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const createJob = await JobServices.createJobIntoDB(req.body);

    sendResponse(res, {
        statusCode: 201,
        success: true,
        message: "Job created successfully",
        data: createJob
    })
});

const getAllJobs = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const { meta, result } = await JobServices.getAllJobsFromDB(req.query as Record<string, string>);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Jobs fetched successfully",
        meta,
        data: result
    })
});

const getSingleJob = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const result = await JobServices.getSingleJobFromDB(id as string);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Job details fetched successfully",
        data: result
    })
});

const deleteJob = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const result = await JobServices.deleteJobFromDB(id as string);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Job deleted successfully",
        data: result
    })
});

export const JobController = {
    createJob,
    getAllJobs,
    getSingleJob,
    deleteJob
}