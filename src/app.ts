import express, { Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { router } from './app/routes';
import { globalErrorHandler } from './app/middlewares/globalErrorHandler';
import notFound from './app/middlewares/notFound';

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors());
app.set("trust proxy", 1);
app.use(express.urlencoded({ extended: true }));

app.use('/api', router);

app.get('/', (req: Request, res: Response) => {
    res.send('Welcome to QuickHire platform!!');
});

app.use(globalErrorHandler);
app.use(notFound);

export default app;