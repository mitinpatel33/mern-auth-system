import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

type SignupRequest = {
  name: string;
  email: string;
  password: string;
};

type SignupResponse = {
  success: boolean;
  message: string;
  user: {
    id: string;
    email: string;
  };
};

type SigninRequest = {
  email: string;
  password: string;
};

type SigninResponse = {
  accessToken: string;
  user: {
    id: string;
    email: string;
  };
};

const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:5000/api",
  credentials: "include",
  prepareHeaders: (headers) => {
    const token = localStorage.getItem("token");
    if (token) headers.set("authorization", `Bearer ${token}`); // ✅ fixed
    return headers;
  }
});

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery,
  endpoints: (builder) => ({
    signup: builder.mutation<SignupResponse, SignupRequest>({
      query: (data) => ({
        url: "/auth/signup", // ✅ fixed
        method: "POST",
        body: data
      })
    }),

    signin: builder.mutation<SigninResponse, SigninRequest>({
      query: (data) => ({
        url: "/auth/signin",
        method: "POST", // ✅ fixed
        body: data
      })
    })
  })
});

export const { useSignupMutation, useSigninMutation } = authApi;