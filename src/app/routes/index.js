"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const auth_route_1 = require("../modules/auth/auth.route");
const jobs_route_1 = require("../modules/jobs/jobs.route");
const applications_route_1 = require("../modules/applications/applications.route");
exports.router = (0, express_1.Router)();
const moduleRoutes = [
    {
        path: '/auth',
        route: auth_route_1.authRoutes
    },
    {
        path: '/jobs',
        route: jobs_route_1.jobRoutes
    },
    {
        path: '/applications',
        route: applications_route_1.applicationRoutes
    },
];
moduleRoutes.forEach((route) => {
    exports.router.use(route.path, route.route);
});
