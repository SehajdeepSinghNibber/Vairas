import cookieParser from 'cookie-parser';
import express from 'express';
import morgan from 'morgan';
import userRouter from './routes/user.route.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
app.use(morgan('dev'));

app.use("/api/v1/users",userRouter);

export default app;