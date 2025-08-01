import { axiosi } from "../../config/axios";

const unwrap = async (request) => {
    try {
        const res = await request;
        return res.data;
    } catch (error) {
        throw error;
    }
};

export const fetchAllBrands = () => unwrap(axiosi.get("/brands"))
