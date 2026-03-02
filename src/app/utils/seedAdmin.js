"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedAdmin = void 0;
const env_1 = require("../config/env");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const auth_model_1 = require("../modules/auth/auth.model");
const seedAdmin = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const isAdminExist = yield auth_model_1.Auth.findOne({ email: env_1.envVars.DEFAULT_ADMIN_EMAIL });
        if (isAdminExist) {
            console.log('Admin already exists!');
            return;
        }
        ;
        const bcryptedPassword = yield bcryptjs_1.default.hash(env_1.envVars.DEFAULT_ADMIN_PASSWORD, Number(env_1.envVars.BCRYPT_SALT_ROUNDS));
        const payload = {
            name: "Don banega Admin!",
            email: env_1.envVars.DEFAULT_ADMIN_EMAIL,
            password: bcryptedPassword,
            role: "ADMIN",
        };
        const admin = yield auth_model_1.Auth.create(payload);
        console.log(admin);
    }
    catch (error) {
        console.log(error);
    }
});
exports.seedAdmin = seedAdmin;
