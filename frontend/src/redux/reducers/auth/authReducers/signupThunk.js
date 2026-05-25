import { createAsyncThunk } from "@reduxjs/toolkit";

const signupThunk = createAsyncThunk(
  "auth/signup",

  async (credentials, { rejectWithValue }) => {
    try {
      const res = await fetch(
        "http://localhost:8000/user/sign-up",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(credentials),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        return rejectWithValue(
          data.message
        );
      }

      return data;
    } catch (error) {
      return rejectWithValue(
        error.message
      );
    }
  }
);

export default signupThunk;