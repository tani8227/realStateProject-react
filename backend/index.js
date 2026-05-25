import express from "express";
import { DB } from "./src/config/db.js";
import "./src/models/index.js";
import api from "./src/api/index.js"
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const port = `${process.env.PORT}`||6000;
const app = express();


DB();

app.use(
    cors({
        origin: `${process.env.FRONTEND_URL}`,
        credentials: true,
    })
);


app.use(express.json());
app.use(express.urlencoded({ extended: true}));

app.use("/", api);

app.listen(port, (err) => {
    if (err) {

        console.log("error in running the server", err);
    }
    console.log("server is running on port :", port);
})