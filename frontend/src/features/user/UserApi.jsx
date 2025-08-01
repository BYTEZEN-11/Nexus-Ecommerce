import { axiosi } from "../../config/axios"

const unwrap = async (request) => {
    try {
        const res = await request;
        return res.data;
    } catch (error) {
        throw error;
    }
};

export const fetchLoggedInUserById = (id)     => unwrap(axiosi.get(`/users/${id}`))
export const updateUserById        = (update) => unwrap(axiosi.patch(`/users/${update._id}`, update))
