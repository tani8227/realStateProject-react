import { where } from "sequelize";
import dotenv from "dotenv";
import passport from "passport";
import { Strategy, ExtractJwt } from "passport-jwt";
import db from "../models/index.js";
dotenv.config();

const User = db.User;

const oprions = {};

oprions.jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
oprions.secretOrKey = `${process.env.JWT_SECRET}`;

passport.use(new Strategy(oprions, async (payload, done) => {
    try {

        console.log("payload", payload)
        const user = await User.findOne(
            {
                where:
                {
                    id: payload.id,
                }
            });
        if (!user) {
            return done(null, false);
        }
        else {
            return done(null, user);
        }
    } catch (error) {
        console.log("error in finding user", error);
    }
}));


export default passport;

