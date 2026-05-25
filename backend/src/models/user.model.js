import passport from "passport";
import { sequelize } from "../config/db.js";
import { DataTypes } from "sequelize";

const User = sequelize.define("User",
    {
        name:
        {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email:
        {
            type: DataTypes.STRING,
            allowNull: false,
        },
        phone:
        {
            type: DataTypes.STRING,
            allowNull: false,
        },
        password:
        {
            type: DataTypes.STRING,
            allowNull: false,
        },
        confirmPassword:
        {
            type: DataTypes.STRING,
            allowNull: false,
        },
        role:
        {
            type:DataTypes.STRING,
            allowNull:false,
        }
    }, { timestamps: true });

export default User;