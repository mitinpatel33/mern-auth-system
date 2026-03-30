import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "../services/authApi";

export const store = configureStore({
    reducer: {
        [authApi.reducerPath]: authApi.reducer
    },
    middleware: (gDM) => gDM().concat(authApi.middleware)
});