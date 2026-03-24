import React, {  createContext, useContext, useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom'

const userContext=createContext()

const AuthContext = ({children}) => {

    const [user,setUser]=useState(null)
    const [loading, setLoading] = useState(true); 
    
    useEffect(() => {
    const savedUser = localStorage.getItem("user");
    console.log("saved user",savedUser);
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

    const login=(user)=>{
        setUser(user)
        localStorage.setItem("user", JSON.stringify(user)); 
    }

    const logout=()=>{
        setUser(null)
        localStorage.removeItem("token")
    }
  return (
    <userContext.Provider value={{user,login,logout}}>
        {children}
    </userContext.Provider>
  )
}

export const useAuth=()=>useContext(userContext)
export default AuthContext