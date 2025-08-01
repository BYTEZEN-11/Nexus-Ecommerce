import { axiosi } from "../../config/axios";

const unwrap = async (request) => {
    try {
        const res = await request;
        return res.data;
    } catch (error) {
        throw error;
    }
};

export const addAddress         = (address) => unwrap(axiosi.post("/address", address))
export const fetchAddressByUserId = (id)     => unwrap(axiosi.get(`/address/user/${id}`))
export const updateAddressById  = (update)  => unwrap(axiosi.patch(`/address/${update._id}`, update))
export const deleteAddressById  = (id)      => unwrap(axiosi.delete(`/address/${id}`))
