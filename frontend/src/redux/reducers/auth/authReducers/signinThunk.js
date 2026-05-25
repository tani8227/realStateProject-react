import { createAsyncThunk } from "@reduxjs/toolkit";
import { jsxs } from "react/jsx-runtime";


const signinThunk = createAsyncThunk(
    "auth/sign-in",
    async (creadentials, { rejectWithValue }) => {
        try {
            const res = await fetch(`http://localhost:8000/user/sign-in`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type":"application/json",
                    },
                    body: JSON.stringify(creadentials)
                });

            const data = await res.json();


            if (!res.ok) {
                return rejectWithValue(
                    data.message
                );
            }
            console.log(data)
            localStorage.setItem("token", data.token);
            return data;
        } catch (error) {
            console.log("error in sign up", error);
        }
    }
);

export default signinThunk;