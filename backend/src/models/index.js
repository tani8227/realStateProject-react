import { sequelize } from "../config/db.js";
import User from "./user.model.js";
import Property from "./property.js";

const db = {};

db.sequelize = sequelize;
db.User = User;
db.Property= Property;

db.sequelize.sync().then(() => {
    console.log("re-sync");
});

export default db;