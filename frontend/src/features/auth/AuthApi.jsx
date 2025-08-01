import {axiosi} from '../../config/axios'

const unwrap = async (request) => {
    try {
        const res = await request
        return res.data
    } catch (error) {
        throw error
    }
}

export const signup      = (cred) => unwrap(axiosi.post("auth/signup", cred))
export const login       = (cred) => unwrap(axiosi.post("auth/login", cred))
export const verifyOtp   = (cred) => unwrap(axiosi.post("auth/verify-otp", cred))
export const resendOtp   = (cred) => unwrap(axiosi.post("auth/resend-otp", cred))
export const forgotPassword = (cred) => unwrap(axiosi.post("auth/forgot-password", cred))
export const resetPassword  = (cred) => unwrap(axiosi.post("auth/reset-password", cred))
export const checkAuth    = () => unwrap(axiosi.get("auth/check-auth"))
export const logout       = () => unwrap(axiosi.get("auth/logout"))
