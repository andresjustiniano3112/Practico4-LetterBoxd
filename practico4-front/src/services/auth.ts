import type { LoginResponse, User } from "../types/api";
import { apiClient, setAuthToken } from "./apiClient";

const STORAGE_KEY = "practico4_auth";

interface AuthData {
    token: string;
    user: User;
}

export const loadAuthFromStorage = (): AuthData | null => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try {
        const parsed: AuthData = JSON.parse(raw);
        setAuthToken(parsed.token);
        return parsed;
    } catch {
        return null;
    }
};

export const saveAuthToStorage = (data: AuthData | null) => {
    if (data) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        setAuthToken(data.token);
    } else {
        localStorage.removeItem(STORAGE_KEY);
        setAuthToken(null);
    }
};

export const loginRequest = async (email: string, password: string): Promise<AuthData> => {
    const response = await apiClient.post<LoginResponse>("/auth/login", { email, password });

    const data: AuthData = {
        token: response.data.access_token,
        user: response.data.user,
    };

    saveAuthToStorage(data);
    return data;
};

export const registerRequest = async (email: string, password: string, fullName: string) => {
    const response = await apiClient.post("/auth/register", {
        email,
        password,
        fullName,
    });
    return response.data;
};
