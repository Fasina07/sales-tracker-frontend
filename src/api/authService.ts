import api from "./axios";

export const loginUser = (data: {
    username: string;
    password: string;
}) => api.post("/auth/login", data);

export const registerUser = (data: {
    fullName: string;
    username: string;
    password: string;
}) => api.post("/auth/register", data);