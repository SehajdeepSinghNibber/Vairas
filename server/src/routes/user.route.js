import express from 'express'
import { createUserController, loginUserController, profileController, logoutUserController } from '../controllers/user.controller.js'
import { body } from 'express-validator';
import multer from 'multer';
import { authUser } from '../middleware/auth.middleware.js';

const userRouter = express.Router()
const parseMultipartForm = multer().none();

userRouter.post('/register',
    parseMultipartForm,
    body('email').isEmail().withMessage('Email must be a valid email address.'),
    body('password').isLength({ min: 6 }).withMessage('Password must be atleast 6 characters long.'),
    createUserController);

userRouter.post('/login',
    parseMultipartForm,
    body('email').isEmail().withMessage('Email must be a valid email address.'),
    body('password').isLength({ min: 6 }).withMessage('Password must be atleast 6 characters long.'),
    loginUserController
)

userRouter.get('/profile',authUser,profileController)

userRouter.get('/logout',authUser,logoutUserController)

export default userRouter;
