import { createSlice } from '@reduxjs/toolkit';

const orderSlice = createSlice({
    name : 'order',
    initialState : {
        loading : false,
        order : {},
        orders : [],
        error : null
    },
    reducers  : {
        createOrderRequest(state, action){
            return {
                ...state,
                loading : true,
                error : null
            }
        },
        createOrderSuccess(state, action){
            return {
                ...state,
                loading : false,
                order : action.payload.order,
                error : null
            }
        },
        createOrderFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        getOrdersRequest(state, action){
            return {
                ...state,
                loading : true,
                error : null
            }
        },
        getOrdersSuccess(state, action){
            return {
                ...state,
                loading : false,
                orders : action.payload.orders,
                error : null
            }
        },
        getOrdersFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        }
    }
});

const { actions, reducer } = orderSlice;

export const { createOrderRequest, 
    createOrderSuccess, 
    createOrderFail,
    getOrdersRequest,
    getOrdersSuccess,
    getOrdersFail
 } = actions;

export default reducer;