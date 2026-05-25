import { createAsyncThunk } from "@reduxjs/toolkit";
import refactorForm from "../../../../utils/refoctorForm.js";

const addPropertyThunk = createAsyncThunk(
    "/agent/add-property",
    async ({ propertyData, token }, { rejectWithValue }) => {
        try {

            console.log(propertyData);
            const newData = refactorForm(propertyData);

            const res = await fetch('http://localhost:8000/agent/add-property',
                {
                    method: "POST",
                    headers: {
                        "Authorization": `Bearer ${token?.token}`
                    },
                    body: newData,
                }
            );

            const data = await res.json();
            if (data) {
                return data;
            }
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export default addPropertyThunk;