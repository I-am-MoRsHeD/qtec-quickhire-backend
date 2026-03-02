/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { AuthServices } from "./auth.service";
import { sendResponse } from "../../utils/sendResponse";
import { setCookies } from "../../utils/setCookies";


const credentialsLogin = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const loginInfo = await AuthServices.credentialsLogin(req.body);
    setCookies(res, loginInfo);
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Admin logged in successfully",
        data: loginInfo
    })
});


const getAdminInfo = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const result = await AuthServices.getAdminInfo(req.user);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Admin info fetched successfully",
        data: result
    })
});


export const AuthControllers = {
    credentialsLogin,
    getAdminInfo,
}