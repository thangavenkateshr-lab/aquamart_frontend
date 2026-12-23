import axios from 'axios';
import { createOrderFail, createOrderRequest, createOrderSuccess, getOrdersFail, getOrdersRequest, getOrdersSuccess } from '../slices/orderSlice';

export const orderCreate = (orderData) => async(disptach) => {
    try{
        disptach(createOrderRequest());
        const config = {
            headers : {
                'Content-Type' : 'application/json'
            }
        }
        const { data } = await axios.post('/api/order/create', orderData, config);
        disptach(createOrderSuccess(data));
    }
    catch(error){
        disptach(createOrderFail(error.response?.data?.message));
    }
}

export const ordersGet = () => async(disptach) => {
    try{
        disptach(getOrdersRequest());
        const { data } = await axios.get('/api/get/orders');
        disptach(getOrdersSuccess(data));
    }
    catch(error){
        disptach(getOrdersFail(error.response?.data?.message));
    }
}