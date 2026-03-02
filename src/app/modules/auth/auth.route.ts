import { Router } from "express";
import { AuthControllers } from "./auth.controller";
import { checkAuth } from "../../utils/checkAuth";


const router = Router();

router.get('/admin-info', checkAuth(), AuthControllers.getAdminInfo);

router.post('/login', AuthControllers.credentialsLogin);

export const authRoutes = router;