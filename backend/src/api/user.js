import express from "express";
import * as userController from "../controllers/user/userController.js";
const userRouter = express.Router();


userRouter.post("/sign-up", userController.signup);
userRouter.post("/sign-in",  userController.signin);



export default userRouter;