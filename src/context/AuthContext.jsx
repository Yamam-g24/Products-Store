import { createContext, useState, useContext } from "react";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const[token, settoken] = useState(localStorage.getItem('token') || null);
    const login = (Ntoken) => {
        settoken(Ntoken);
        localStorage.setItem('token', Ntoken);
    };
    const logout = () => {
        settoken(null);
        localStorage.removeItem('token');
    };
    return(
        <AuthContext.Provider value={{ token, login, logout }}>
        {children}
    </AuthContext.Provider>
);
};
export const useAuth = () => 
    {
        const context = useContext(AuthContext);
    if(!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
export { AuthProvider };
export default AuthContext;