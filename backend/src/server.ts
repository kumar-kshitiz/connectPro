import express, { Application } from 'express';
import chalk from 'chalk';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import authRoutes from '../routes/auth.route';
import postRoutes from '../routes/post.routes';

dotenv.config();

mongoose.connect('mongodb://127.0.0.1:27017/ntkcnct')
  .then(() => console.log(chalk.green('Database connected!')))
  .catch((err) => console.log(chalk.red('MongoDB Error: '), err));

const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(cors({
  origin: ["http://localhost:8080"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.get('/', (_req, res) => {
  res.json({ message: "Working" });
});

app.use('/auth', authRoutes);
app.use('/',postRoutes);
  
app.listen(3001, () => {
  console.log(chalk.green("Server is running on port 3001"));
}); 