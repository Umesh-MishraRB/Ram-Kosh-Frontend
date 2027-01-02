
import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const checkAuth = async () => {
        try {
            const res = await fetch("/api/auth/me", {
                credentials: "include"
            });

            if (!res.ok) {
                throw new Error("Authentication check failed");
            }

            const data = await res.json();

            console.log("Auth response:", data);

            if (data.authenticated && data.user) {
                setIsAuthenticated(true);
                setUser(data.user);
            } else {
                setIsAuthenticated(false);
                setUser(null);
            }

        } catch (error) {
            console.error("Auth error:", error);
            setIsAuthenticated(false);
            setUser(null);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        checkAuth();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                setIsAuthenticated,
                user,
                loading,
                checkAuth
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
