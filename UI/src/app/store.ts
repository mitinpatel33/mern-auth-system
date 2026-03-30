import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "../services/authApi";
import { dashboardApi } from "../services/dashboardApi";

export const store = configureStore({
    reducer: {
        [authApi.reducerPath]: authApi.reducer,
        [dashboardApi.reducerPath]: dashboardApi.reducer
    },
    middleware: (gDM) => gDM().concat(authApi.middleware, dashboardApi.middleware)
});