import { createContext, useState, useContext, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { login as loginApi } from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            try {
                const decoded = jwtDecode(token);
                // Assuming claim 'role' or 'sub' (subject is username)
                // My JwtService puts 'role' in claims.
                setUser({ username: decoded.sub, role: decoded.role });
            } catch (e) {
                localStorage.removeItem("token");
            }
        }
        setLoading(false);
    }, []);

    const login = async (username, password) => {
        try {
            const token = await loginApi(username, password);
            localStorage.setItem("token", token);
            const decoded = jwtDecode(token);
            setUser({ username: decoded.sub, role: decoded.role });
            return true;
        } catch (e) {
            console.error(e);
            return false;
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
