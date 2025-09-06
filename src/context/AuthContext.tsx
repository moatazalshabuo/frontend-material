import { createContext, useContext, useEffect, useState } from "react";
import type React from "react";
import { UseLoginData } from "../Models/token";
import { UserProfile } from "../Models/user";
import { apiGet, apiPost } from "../hooks/useApi";
import { handleError } from "../handel/AuthHandel";
import { useApp } from "./AppContext";
import { useNavigate } from "react-router";
import axios from "axios";
// import { useNavigate } from "react-router";

interface AuhtProvider {
    userProfile: UserProfile | null;
    usertoken: UseLoginData | null;
    login: ({ username, password }: { username: string, password: string }) => void
    logout: () => void;
    isloggend: boolean;
    isLoading: boolean;
    toggeleLoading: () => void
}
const AuthProvider = createContext<AuhtProvider | undefined>(undefined)

export const AuthContext: React.FC<{ children: React.ReactNode }> = ({ children }) => {


    const app = useApp();
    // const navigate = useNavigate();
    const [usertoken, setUserToken] = useState<UseLoginData | null>(null)
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
    const [isLoading, setLoading] = useState<boolean>(false)
    const [isloggend, setIsloggend] = useState<boolean>(localStorage.getItem('is_loggin') ? true : false);
    const nav = useNavigate()
    async function me() {
        try {
            
            const response = await apiGet('me', {})
            if (response.status == 200) {
                let data = response.data

                storeUserData(data)

                app.onToggleToast('Login done successfuly')
                setLoading(false)
                setIsloggend(true);
                window.location.replace('/')
                
            }
        } catch (err) {

            app.onToggleToast(handleError(err))
            setLoading(false)
        }
    }

    async function login(data: { username: string, password: string }) {
        setLoading(true)
        try {
            const response = await apiPost('token', data)
            if (response.status == 200) {
                storeTokenData(response.data)
               
                axios.defaults.headers.common['Authorization'] = `Bearer ${response.data['access']}`
                await me()

            }

        } catch (err) {
            setLoading(false)
            app.onToggleToast(handleError(err), 'error')

        }

    }
     function logout() {
        localStorage.clear()
        setIsloggend(false)
        setUserProfile({}as UserProfile)
        setUserToken({} as UseLoginData)
        nav('/signin')
    }
    async function refreshToken() {
        try{
            const local_refresh = localStorage.getItem('refresh')
            const response = await apiPost('token/refresh/',{refresh:local_refresh})
            if(response.status == 200){
                const data = response.data
                setUserToken(data)
                // nav('/')
            }else{
                logout()
            }
        }catch(error){
            logout()
        }
    }

    function toggeleLoading() {
        setLoading(!isLoading)
    }

    function storeUserData(user: UserProfile) {
        // التخزين في localStorage
        localStorage.setItem('id', `${user.id}`);
        localStorage.setItem("username", user.username);
        localStorage.setItem("role", user.role);
        localStorage.setItem("full_name", `${user.first_name} ${user.last_name}`);
        localStorage.setItem('store',user.store!)
        

        // التخزين في state
        setUserProfile(user);
    }


    function storeTokenData(tokenData: UseLoginData) {
        console.log('1' + tokenData.access)
        // تخزين التوكنات في localStorage
        localStorage.setItem("token", tokenData.access);
        localStorage.setItem("refresh", tokenData.refresh);
        localStorage.setItem("is_loggin", "true");
        // تخزين التوكنات في state
        setUserToken(tokenData);
    }

   

    function loadUserFromLocalStorage() {
    const access = localStorage.getItem("token");
    const refresh = localStorage.getItem("refresh");
    const username = localStorage.getItem("username");
    const role = localStorage.getItem("role");
    const store = localStorage.getItem("store");
    const id = localStorage.getItem("id");
    const full_name = localStorage.getItem("full_name");
    const is_loggin = localStorage.getItem("is_loggin") === "true";

    if (access && refresh) {
        setUserToken({ access, refresh });
    }

    if (username && role && id) {
        const [first_name = "", last_name = ""] = full_name?.split(" ") || [];
        setUserProfile({
            id: parseInt(id),
            username,
            role,
            first_name,
            last_name,
            store,
        });
    }

    setIsloggend(is_loggin);
}

  
    useEffect(() => {
    loadUserFromLocalStorage();
    if (localStorage.getItem("refresh")) {
        refreshToken();
    }
}, []);
 
    return (
        <AuthProvider.Provider value={{ userProfile, usertoken, login, logout, isloggend, isLoading, toggeleLoading }}>
            {/* {isLoading ? children : <>Loadinf</>} */}
            {children}
        </AuthProvider.Provider>
    )
}
export const useAuth = () => useContext(AuthProvider) 