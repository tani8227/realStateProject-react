import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../reducers/auth/authSlice.js";
import propertyReducer from "../reducers/property/propertySlice.js";

const store = configureStore(
    {
        reducer:
        {
            "auth":authReducer,
            "property":propertyReducer,
        }
    });

    export default store;