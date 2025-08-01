import {axiosi} from '../../config/axios'

const unwrap = async (request) => {
    try {
        const res = await request;
        return res.data;
    } catch (error) {
        throw error;
    }
};

export const createReview          = (review) => unwrap(axiosi.post('/reviews', review))
export const fetchReviewsByProductId = (id)    => unwrap(axiosi.get(`/reviews/product/${id}`))
export const updateReviewById      = (update) => unwrap(axiosi.patch(`/reviews/${update._id}`, update))
export const deleteReviewById      = (id)     => unwrap(axiosi.delete(`/reviews/${id}`))
