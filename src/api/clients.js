import axios from "axios"

export const api = axios.create({
    baseURL: 'https://nest-js-basic-api.onrender.com/users/6a4f4c57-5a12-4c6b-a9a5-9b9a2f8b5c31/notes'

})