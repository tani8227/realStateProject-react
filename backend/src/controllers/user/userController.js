import jwt from "jsonwebtoken";
import db from "../../models/index.js";

const User = db.User;


export const signup = async (req, res) => {
    try {
        console.log(req.body)
        const userExist = await User.findOne({
            where:
            {
                email: req.body.email,
            }
        });
        if (userExist) {
            return res.status(201).json(
                {
                    user: userExist,
                    message: "user already existed"
                })
        }

        const user = await User.create(req.body);
        return res.status(200).json(
            {
                user: user,
                message: "sign up successfully"
            })
    } catch (error) {
        console.log("error in sign up", error);
    }
}


export const signin = async (req, res) => {
    try {

        const { email, password } = req.body
        const user = await User.findOne({
            where:
            {
                email: email,
            }
        });
        if (!user) {
            return res.status(401).json(
                {
                    message: "user not found"
                })
        }
        if (user && user?.password != password) {
            return res.status(401).json(
                {
                    message: "email/password incorrect"
                })
        } else {

            const token = jwt.sign({id: user.id}, "realstate", { expiresIn: "7d" });

            return res.status(200).json(
                {
                    user: user,
                    token: token,
                    message: "sign up successfully"
                });
        }
    } catch (error) {
        console.log("error in sign in", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}


