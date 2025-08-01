import axios from 'axios'

const baseURL = process.env.REACT_APP_BASE_URL

if (!baseURL) {
    console.warn('REACT_APP_BASE_URL is not set. API requests will go to the current origin.')
}

export const axiosi = axios.create({
    withCredentials: true,
    baseURL: baseURL || undefined,
})

axiosi.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            return Promise.reject(error.response.data || { message: 'Request failed' })
        }
        return Promise.reject({ message: error.message || 'Network error' })
    }
)
