export type User = {
    id: string;
    email: string;
    role: "admin" | "user";
};

export type SigninResponse = {
    success: boolean;
    message: string;
    data: {
        accessToken: string;
        user: User;
    };
};