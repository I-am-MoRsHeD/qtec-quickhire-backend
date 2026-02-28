import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.route";
import { jobRoutes } from "../modules/jobs/jobs.route";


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
];


moduleRoutes.forEach((route) => {
    router.use(route.path, route.route);
})