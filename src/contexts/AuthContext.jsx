import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const savedUser = localStorage.getItem('user');
        if(savedUser){
            const userJson = JSON.parse(savedUser)
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setUser(userJson.user)
            setIsLoggedIn(true)
        }
        setLoading(false)
    },[])

    const login = (userData)=>{
        console.log(userData.user);
        setUser(userData)
        setIsLoggedIn(true)
        localStorage.setItem('user', JSON.stringify(userData))

        localStorage.setItem('token', userData.token)
    }

    const logout = () =>{
        setUser(null)
        setIsLoggedIn(false)
        localStorage.removeItem('token')
        localStorage.removeItem('user')
    }

    const values = {
        login,
        logout,
        user, 
        isLoggedIn, 
        loading
    }

    return (
    <AuthContext.Provider value={ values }>
        {children}
    </AuthContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = ()=>{
    const context = useContext(AuthContext)

    if(!context){
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}