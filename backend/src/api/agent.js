import express from "express";
import * as agentController from "../controllers/agent/agentController.js";
import passport from "../config/passport.js";
import multer from "../middleWares/multer/multer.js";

const agentRouter = express.Router();

agentRouter.post("/add-property", passport.authenticate('jwt', { session: false }), multer.fields([
    {
        name: "configurationImages", maxCount: 5
    },
    {
        name: "images", maxCount: 5
    },
    {
        name: "videos", maxCount: 5
    },
    {
        name: "rera", maxCount: 5
    },
    {
        name: "floorPlanDocument", maxCount: 5
    },
    {
        name: "legalNoc", maxCount: 5
    },
    {
        name: "ownershipProof", maxCount: 5
    },
])
    , agentController.addProperty);

export default agentRouter;