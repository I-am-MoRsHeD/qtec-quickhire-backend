import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.route";
import { jobRoutes } from "../modules/jobs/jobs.route";
import { applicationRoutes } from "../modules/applications/applications.route";


export const router = Router();

const moduleRoutes = [
    {
        path: '/auth',
        route: authRoutes
    },
    {
        path: '/jobs',
        route: jobRoutes
    },
    {
        path: '/applications',
        route: applicationRoutes
    },
];


moduleRoutes.forEach((route) => {
    router.use(route.path, route.route);
})