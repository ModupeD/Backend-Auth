import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { env } from './config/env.js';
import { router as usersRouter} from './routes/users.routes.js';

export const app = express();


app.use(helmet());
app.use(cors({ origin: env.webOrigin }))
app.use(express.json({ limit: '10kb'}));

app.get('/', (_req, res) => {
    res.status(200).json({ status: 'ok' });
})

app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'ok', service: 'user-registration-api' });
})

app.use(usersRouter);