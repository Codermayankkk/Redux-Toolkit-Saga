import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface ApiPayload {
  payload: any;
  callback?: (status: number, response: any, message: string) => void;
}

interface StateType {
  loading: boolean;
  status: string | number;
  message: string;
  data: any[];
}

const initialState: StateType = {
  loading: false,
  status: "",
  message: "",
  data: [],
};

export const getPostsSlice = createSlice({
  name: "getPosts",
  initialState,
  reducers: {
    getPostsRequest: (state, action: PayloadAction<ApiPayload>) => {
      console.log("callback actions", action.payload?.callback, action.payload);
      state.loading = true;
      action.payload?.callback,
      action.payload
    },
    getPostsSuccess: (state, action: PayloadAction<{status: number, data: any[], message: string}>) => {
      state.loading = false;
      state.status = action.payload.status;
      state.message = action.payload.message;
      state.data = action.payload.data;
    },
    getPostsFailure: (state, action: PayloadAction<{status: number; message: string}>) => {
      state.loading = false;
      state.status = action.payload.status;
      state.message = action.payload.message;
      state.data = [];
    },
    getPostsReset: () => initialState,
  },
});

export const {getPostsRequest, getPostsSuccess, getPostsFailure, getPostsReset} = getPostsSlice.actions;

export default getPostsSlice.reducer;
