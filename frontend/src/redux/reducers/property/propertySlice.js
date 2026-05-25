import { createSlice } from "@reduxjs/toolkit";
import addPropertyThunk from "./propertyReducers/addPropertyThunk.js";


const initialState = {
  basicInfo: {},
  propertyDetails: {},
  configurations: {},
  media: {
    images: [],
    videos: [],
  },
  documents: {
    rera: [],
    floorPlan: [],
    legalNoc: [],
    ownershipProof: [],
  },
  loading: false,
  error: false,
};

const propertySlice = createSlice({
  name: "property",

  initialState,

  reducers: {

    setBasicInfo: (
      state,
      action
    ) => {
      state.basicInfo =
        action.payload;
    },



    setPropertyDetails: (
      state,
      action
    ) => {
      state.propertyDetails =
        action.payload;
    },


    setConfiguration: (
      state,
      action
    ) => {
      state.configurations =
        action.payload;
    },

    setMedia: (
      state,
      action
    ) => {
      state.media = action.payload;
    },

    setDocuments: (
      state,
      action
    ) => {
      state.documents =
        action.payload;
    },

    resetProperty: (state) => {
      state.basicInfo = {};

      state.propertyDetails = {};

      state.configurations = [];

      state.media = {};

      state.documents = {};
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(addPropertyThunk.pending, (state, action) => {
        state.loading = true
      })
      .addCase(addPropertyThunk.fulfilled, (state, action) => {
        state.loading = false
      })
      .addCase(addPropertyThunk.rejected, (state, action) => {
        state.error = action.payload,
          state.loading = false
      })

  }


});

export const {
  setBasicInfo,
  setPropertyDetails,
  setConfiguration,
  setMedia,
  setDocuments,
  resetProperty,
} = propertySlice.actions;

export default propertySlice.reducer;