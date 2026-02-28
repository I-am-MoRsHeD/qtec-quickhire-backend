import { Router } from "express";
import { validateSchema } from "../../middlewares/validateSchema";
import { ApplicationValidation } from "./applications.validation";
import { ApplicationController } from "./applications.controller";


const router = Router();

router.post('/',
    validateSchema(ApplicationValidation.createApplicationValidationSchema),
    ApplicationController.createApplication
)


export const applicationRoutes = router;