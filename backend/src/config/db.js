import { Sequelize } from "sequelize";
import env from "dotenv";
env.config();

const sequelize = new Sequelize(`${process.env.DATABASE_NAME}`,`${process.env.USER_NAME}`, `${process.env.PASSWORD}`,
    {
        host:"localhost",
        dialect:"mysql",
        logging:false,
    });

    const DB=()=>
        {
            sequelize.authenticate()
            .then(()=>
                {
                    console.log("successfully connect to db");
                })
            .catch((err)=>
                {
                    console.log("error in connecting to db", err);
                })    
        }

export {DB, sequelize};        

