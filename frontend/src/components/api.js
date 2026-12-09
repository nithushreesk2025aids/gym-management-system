import axios from "axios"

const API = axios.create({
    baseURL:"https://gym-management-system-cxrh.vercel.app/"
})
export default API;