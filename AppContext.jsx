import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from 'js-cookie';
export const AppContext = createContext();

export const AppContextProvider = ({children})=>{

    const navigate = useNavigate();
    const storedUser = Cookies.get('user');
    const storedRoadmap = Cookies.get('roadmapData');
    
    const [user, setUser] = useState(storedUser ? JSON.parse(storedUser) : null);
    const [isAdmin, setIsAdmin] = useState(false)
    const [showUserLogin, setShowUserLogin] = useState(false)
    const [roadmapData, setRoadmapData] = useState(storedRoadmap ? JSON.parse(storedRoadmap) : null);


    const value = {navigate,user,setUser,setIsAdmin,isAdmin,showUserLogin,setShowUserLogin,roadmapData,setRoadmapData}
    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
}

export const useAppContext = ()=>{
    return useContext(AppContext)
}
