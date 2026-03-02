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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationServices = void 0;
const applications_model_1 = require("./applications.model");
const createApplication = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const lastApplication = yield applications_model_1.Application.findOne({}, { id: 1 }).sort({ id: -1 });
    const nextId = lastApplication ? lastApplication.id + 1 : 1;
    const applicationData = Object.assign(Object.assign({}, payload), { id: nextId });
    const result = yield applications_model_1.Application.create(applicationData);
    return result;
});
exports.ApplicationServices = {
    createApplication
};
