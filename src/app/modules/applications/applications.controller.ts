/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { ApplicationServices } from "./applications.service";


const createApplication = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const result = await ApplicationServices.createApplication(req.body);

    sendResponse(res, {
        statusCode: 201,
        success: true,
        message: "Application sent successfully",
        data: result
    })
});

export const ApplicationController = {
    createApplication
};