import express from 'express'
import { createUserController } from '../controllers/user.controller.js'
import { body } from 'express-validator';
import multer from 'multer';

const userRouter = express.Router()
const parseMultipartForm = multer().none();

userRouter.post('/register',
    parseMultipartForm,
    body('email').isEmail().withMessage('Email must be a valid email address.'),
    body('password').isLength({ min: 6 }).withMessage('Password must be atleast 6 characters long.'),
    createUserController);


export default userRouter;
