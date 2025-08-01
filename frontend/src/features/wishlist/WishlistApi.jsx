import {axiosi} from '../../config/axios'

const unwrap = async (request) => {
    try {
        const res = await request;
        return res.data;
    } catch (error) {
        throw error;
    }
};

export const createWishlistItem   = (data)   => unwrap(axiosi.post("/wishlist", data))

export const fetchWishlistByUserId = async (id) => {
    try {
        const res = await axiosi.get(`/wishlist/user/${id}`)
        const totalResults = res.headers.get("X-Total-Count")
        return { data: res.data, totalResults: totalResults }
    } catch (error) {
        throw error
    }
}

export const updateWishlistItemById = (update) => unwrap(axiosi.patch(`/wishlist/${update._id}`, update))
export const deleteWishlistItemById = (id)     => unwrap(axiosi.delete(`/wishlist/${id}`))
