import {axiosi} from '../../config/axios'

const unwrap = async (request) => {
    try {
        const res = await request;
        return res.data;
    } catch (error) {
        throw error;
    }
};

export const addToCart           =(item)=>unwrap(axiosi.post('/cart', item))
export const fetchCartByUserId   =(id)=>unwrap(axiosi.get(`/cart/user/${id}`))
export const updateCartItemById  =(update)=>unwrap(axiosi.patch(`/cart/${update._id}`, update))
export const deleteCartItemById  =(id)=>unwrap(axiosi.delete(`/cart/${id}`))
export const resetCartByUserId   =(userId)=>unwrap(axiosi.delete(`/cart/user/${userId}`))
