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
exports.JobServices = void 0;
const QueryBuilder_1 = require("../../utils/QueryBuilder");
const jobs_constant_1 = require("./jobs.constant");
const jobs_model_1 = require("./jobs.model");
const createJobIntoDB = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const lastJob = yield jobs_model_1.Job.findOne({}, { id: 1 }).sort({ id: -1 });
    const nextId = lastJob ? lastJob.id + 1 : 1;
    const jobData = Object.assign(Object.assign({}, payload), { id: nextId });
    const result = yield jobs_model_1.Job.create(jobData);
    return result;
});
const getAllJobsFromDB = (query) => __awaiter(void 0, void 0, void 0, function* () {
    const jobQuery = new QueryBuilder_1.QueryBuilder(jobs_model_1.Job.find(), query)
        .search(jobs_constant_1.jobSearchableFields)
        .filter()
        .sort()
        .paginate();
    const [result, meta] = yield Promise.all([
        jobQuery.modelQuery,
        jobQuery.getMeta()
    ]);
    return {
        meta,
        result,
    };
});
const getSingleJobFromDB = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield jobs_model_1.Job.findOne({ id: Number(id) });
    return result;
});
const deleteJobFromDB = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield jobs_model_1.Job.findOneAndDelete({ id: Number(id) });
    return result;
});
exports.JobServices = {
    createJobIntoDB,
    getAllJobsFromDB,
    getSingleJobFromDB,
    deleteJobFromDB,
};
