import { axiosi } from "../../config/axios";

const unwrap = async (request) => {
    try {
        const res = await request;
        return res.data;
    } catch (error) {
        throw error;
    }
};

export const addProduct=(data)=>unwrap(axiosi.post('/products',data))

export const fetchProducts=async(filters)=>{

    let queryString=''

    if(filters.brand){
        filters.brand.map((brand)=>{
            queryString+=`brand=${brand}&`
        })
    }
    if(filters.category){
        filters.category.map((category)=>{
            queryString+=`category=${category}&`
        })
    }

    if(filters.pagination){
        queryString+=`page=${filters.pagination.page}&limit=${filters.pagination.limit}&`
    }

    if(filters.sort){
        queryString+=`sort=${filters.sort.sort}&order=${filters.sort.order}&`
    }

    if(filters.user){
        queryString+=`user=${filters.user}&`
    }

    try {
        const res=await axiosi.get(`/products?${queryString}`)
        const totalResults=res.headers.get("X-Total-Count")
        return {data:res.data,totalResults:totalResults}
    } catch (error) {
        throw error
    }
}
export const fetchProductById=(id)=>unwrap(axiosi.get(`/products/${id}`))
export const updateProductById=(update)=>unwrap(axiosi.patch(`/products/${update._id}`,update))
export const undeleteProductById=(id)=>unwrap(axiosi.patch(`/products/undelete/${id}`))
export const deleteProductById=(id)=>unwrap(axiosi.delete(`/products/${id}`))
