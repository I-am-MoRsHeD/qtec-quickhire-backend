"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.envVars = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
;
const requiredEnvVariables = ['PORT', 'MONGO_URL', 'NODE_ENV', 'BCRYPT_SALT_ROUNDS', 'JWT_ACCESS_SECRET', 'JWT_ACCESS_EXPIRES', 'JWT_REFRESH_SECRET', 'JWT_REFRESH_EXPIRES', 'DEFAULT_ADMIN_EMAIL', 'DEFAULT_ADMIN_PASSWORD', "ORIGINS"];
const loadEnvVariables = () => {
    requiredEnvVariables.forEach((envVar) => {
        if (!process.env[envVar]) {
            throw new Error(`Missing environment variable: ${envVar}`);
        }
        ;
    });
    return {
        PORT: process.env.PORT,
        MONGO_URL: process.env.MONGO_URL,
        BCRYPT_SALT_ROUNDS: process.env.BCRYPT_SALT_ROUNDS,
        NODE_ENV: process.env.NODE_ENV,
        JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET,
        JWT_ACCESS_EXPIRES: process.env.JWT_ACCESS_EXPIRES,
        JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
        JWT_REFRESH_EXPIRES: process.env.JWT_REFRESH_EXPIRES,
        DEFAULT_ADMIN_EMAIL: process.env.DEFAULT_ADMIN_EMAIL,
        DEFAULT_ADMIN_PASSWORD: process.env.DEFAULT_ADMIN_PASSWORD,
        ORIGINS: process.env.ORIGINS
    };
};
exports.envVars = loadEnvVariables();
