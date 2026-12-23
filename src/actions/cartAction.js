import { addToCartFail, addToCartRequest, addToCartSuccess, clearAllCartsError, deleteCartFail, deleteCartRequest, deleteCartSuccess, getAllCartsFail, getAllCartsRequest, getAllCartsSuccess, updateCartFail, updateCartRequest, updateCartSuccess } from '../slices/cartSlice';
import axios from 'axios';

export const addToCarts = (fishId, quantity) => async(dispatch) => {
    try{
        dispatch(addToCartRequest());
        const config = {
            headers : {
                'Content-Type' : 'application/json'
            }
        }
        const { data } = await axios.post('/api/create/cart', {fishId, quantity}, config)
        dispatch(addToCartSuccess(data));
    }
    catch(error){
        dispatch(addToCartFail(error.response.data.message));
    }
}

export const getAllCarts = () => async(dispatch) => {
    try{
        dispatch(getAllCartsRequest());
        const { data } = await axios.get('/api/carts');
        dispatch(getAllCartsSuccess(data));
    }
    catch(error){
        dispatch(getAllCartsFail(error.response.data.message));
    }
}

export const updateCartsQuantity = (id, quantity) => async(dispatch) => {
    try{
        dispatch(updateCartRequest());
        const config = {
            headers : {
                'Content-Type' : 'application/json'
            }
        }
        const { data } = await axios.put('/api/update/cart', {id, quantity}, config)
        dispatch(updateCartSuccess(data));
    }
    catch(error){
        dispatch(updateCartFail(error.response.data.message));
    }
}

export const deleteCarts = (id) => async(dispatch) => {
    try {
        dispatch(deleteCartRequest());
        const { data } = await axios.delete('/api/delete/cart', {
            data: { id },
            headers: {
                'Content-Type': 'application/json'
            }
        });
        dispatch(deleteCartSuccess(data.id));
    }
    catch(error) {
        dispatch(deleteCartFail(error.response.data.message));
    }
}

export const clearErrorCarts = () => async(dispatch) => {
    dispatch(clearAllCartsError());
}