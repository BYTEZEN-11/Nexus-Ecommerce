import {axiosi} from '../../config/axios'

const unwrap = async (request) => {
    try {
        const res = await request;
        return res.data;
    } catch (error) {
        throw error;
    }
};

export const createOrder       = (order)      => unwrap(axiosi.post("/orders", order))
export const getOrderByUserId  = (id)          => unwrap(axiosi.get(`/orders/user/${id}`))
export const getAllOrders      = ()            => unwrap(axiosi.get(`/orders`))
export const updateOrderById   = (update)      => unwrap(axiosi.patch(`/orders/${update._id}`, update))
