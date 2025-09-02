import { combineReducers } from "@reduxjs/toolkit";
import getPostsSlice from "../slices/getPostsSlice";

export const rootReducers = combineReducers({
    getPostsSlice: getPostsSlice,
});