import { configureStore } from "@reduxjs/toolkit";
import languageReducer from './slices/langSlice';

export const store = configureStore({
    reducer : {
        language : languageReducer
    }
})