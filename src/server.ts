import 'dotenv/config';
import {app} from './app'
import { connectDB } from './config/db';

const startServer = async (): Promise<void> => {
  await connectDB();
  app.listen(Number(process.env.PORT))
};

startServer();
