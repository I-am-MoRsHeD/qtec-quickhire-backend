import { Router } from "express";
import { checkAuth } from "../../utils/checkAuth";
import { validateSchema } from "../../middlewares/validateSchema";
import { JobValidation } from "./jobs.validation";
import { JobController } from "./jobs.controller";


const router = Router();

router.get("/",
    JobController.getAllJobs
);

router.get('/:id',
    JobController.getSingleJob
);

router.post("/",
    checkAuth(),
    validateSchema(JobValidation.createJobValidationSchema),
    JobController.createJob
);

router.delete('/:id',
    checkAuth(),
    JobController.deleteJob
);

export const jobRoutes = router;