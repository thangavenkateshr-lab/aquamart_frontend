import axios from 'axios';
import {
    deleteFishFail,
    deleteFishRequest,
    deleteFishSuccess,
    editFishFail,
    editFishRequest,
    editFishSuccess,
    editOrderFail,
    editOrderRequest,
    editOrderSuccess,
    getAllFishesAdminFail,
    getAllFishesAdminRequest,
    getAllFishesAdminSuccess,
    getAllOrdersFail,
    getAllOrdersRequest,
    getAllOrdersSuccess
} from '../slices/adminSlice';


export const adminGetFoods = () => async (dispatch) => {
    try {
        dispatch(getAllFishesAdminRequest());
        const { data } = await axios.get('/api/admin/foods');
        dispatch(getAllFishesAdminSuccess(data));
    }
    catch (error) {
        dispatch(getAllFishesAdminFail(error.response?.data?.message));
    }
};


export const adminEditFood = (id) => async (dispatch) => {
    try {
        dispatch(editFishRequest());
        const { data } = await axios.put(`/api/update/food/${id}`);
        dispatch(editFishSuccess(data));
    } catch (error) {
        dispatch(editFishFail(error.response?.data?.message));
    }
};


export const adminDeleteFood = (id) => async (dispatch) => {
    try {
        dispatch(deleteFishRequest());
        await axios.delete(`/api/delete/food/${id}`);
        dispatch(deleteFishSuccess());
    }
    catch (error) {
        dispatch(deleteFishFail(error.response?.data?.message));
    }
};


// Get All Orders - Admin
export const adminGetOrders = () => async (dispatch) => {
    try {
        dispatch(getAllOrdersRequest());
        const { data } = await axios.get('/api/admin/orders');
        dispatch(getAllOrdersSuccess(data));
    }
    catch (error) {
        dispatch(getAllOrdersFail(error.response?.data?.message));
    }
};


// Update Order Status - Admin
export const adminEditOrder = (id, orderStatus) => async (dispatch) => {
    try {
        dispatch(editOrderRequest());
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        };
        const { data } = await axios.put(`/api/admin/order/update/${id}`, {orderStatus}, config);
        dispatch(editOrderSuccess(data));
    }
    catch (error) {
        dispatch(editOrderFail(error.response?.data?.message));
    }
};