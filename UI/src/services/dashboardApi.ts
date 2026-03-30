import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export type DashboardStats = {
    users: number;
    revenue: number;
    orders: number;
};

export type ChartData = {
    name: string;
    value: number;
};

export const dashboardApi = createApi({
    reducerPath: "dashboardApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:5000/api",
        credentials: "include",
        prepareHeaders: (headers) => {
            const token = localStorage.getItem("token");
            if (token) headers.set("authorization", `Bearer ${token}`);
            return headers;
        }
    }),
    endpoints: (builder) => ({
        getStats: builder.query<DashboardStats, void>({
            query: () => "/dashboard/stats"
        }),
        getChart: builder.query<ChartData[], void>({
            query: () => "/dashboard/chart"
        })
    })
});

export const { useGetStatsQuery, useGetChartQuery } = dashboardApi;