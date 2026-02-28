
import { IApplications } from "./applications.interface";
import { Application } from "./applications.model";

const createApplication = async (payload: IApplications) => {
    const lastApplication = await Application.findOne({}, { id: 1 }).sort({ id: -1 });
    const nextId = lastApplication ? lastApplication.id + 1 : 1;

    const applicationData = {
        ...payload,
        id: nextId
    };

    const result = await Application.create(applicationData);

    return result;
};

export const ApplicationServices = {
    createApplication
};