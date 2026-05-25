import { createSlice } from "@reduxjs/toolkit";
import signupThunk from "./authReducers/signupThunk.js";
import signinThunk from "./authReducers/signinThunk.js";

const initialState =
{
    user: null,
    isLogin: false,
    token: null,
    error: null,
    loading : null
}

const authSlice = createSlice({

    name: "auth",
    initialState,
    reducers:
    {
        setToken: (state, action) => {
            state.token = action.payload;
            state.isLogin = true;
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(signupThunk.pending, (state, action) => {
                state.loading = true;
            })
            .addCase(signupThunk.fulfilled, (state, action) => {
                state.loading = false;
            })
            .addCase(signupThunk.rejected, (state, action) => {
                state.loading = false;
            })

        builder
            .addCase(signinThunk.pending, (state, action) => {
                state.loading = true;
            })
            .addCase(signinThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.isLogin = true;
                state.token = action.payload.token;
                state.user = action.payload.user;
            })
            .addCase(signinThunk.rejected, (state, action) => {
                state.error = action.payload;
            })
    }
});

export const {setToken}= authSlice.actions;
const authReducer= authSlice.reducer;
export default authReducer;