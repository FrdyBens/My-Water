import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import bodyParser from 'body-parser';
import env from './config/env';
import router from './routes';

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(morgan('dev'));

app.use('/api', router);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', environment: env.nodeEnv });
});

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ message: err.message });
});

const port = env.port;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

export default app;
