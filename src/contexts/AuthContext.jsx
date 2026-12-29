import { createContext, useEffect, useState } from "react";
// import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const checkAuth = async () => {
        try {
            const res = await fetch(
                "/api/auth/me"
                 
            );
            const data = await res.json()
            // console.log(data.authenticated)
            setIsAuthenticated(data.authenticated);
            setUser(data.user);

        } catch (error) {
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