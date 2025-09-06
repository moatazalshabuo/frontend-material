import axios from 'axios'
import { hendleError } from '../handel/AuthHandel'
import { UseLoginData } from '../Models/token'
const api = "http:localhost:8000/api"

export const loginAPi = async (username: string, password: string) => {
    try {
        const data = await axios.post<UseLoginData>(api + "/token", {
            username: username,
            password: password
        })
        console.log(data)
    } catch (error) {
        hendleError(error)
    } 
}