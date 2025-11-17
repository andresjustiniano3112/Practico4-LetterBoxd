/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useEffect, useState } from "react";
import type { User } from "../types/api";
import { loadAuthFromStorage, loginRequest, saveAuthToStorage } from "../services/auth";

interface AuthContextValue {
    user: User | null;
    token: string | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const stored = loadAuthFromStorage();
        if (stored) {
            setUser(stored.user);
            setToken(stored.token);
        }
        setLoading(false);
    }, []);

    const login = async (email: string, password: string) => {
        const data = await loginRequest(email, password);
        setUser(data.user);
        setToken(data.token);
    };

    const logout = () => {
        saveAuthToStorage(null);
        setUser(null);
        setToken(null);
    };

    const value: AuthContextValue = {
        user,
        token,
        loading,
        login,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth debe usarse dentro de AuthProvider");
    }
    return ctx;
};
