import { createSlice } from '@reduxjs/toolkit';

const adminSlice = createSlice({
    name : 'admin',
    initialState : {
        loading : false,
        error : null,
        adminOrders : [],
        editOrder : {},
        adminFoods : [],
        editFood : {}
    },
    reducers : {
        getAllOrdersRequest(state, action){
            return {
                ...state,
                loading : true
            }
        },
        getAllOrdersSuccess(state, action){
            return {
                ...state,
                loading : false,
                adminOrders : action.payload.orders
            }
        },
        getAllOrdersFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        editOrderRequest(state, action){
            return {
                ...state,
                loading : true
            }
        },
        editOrderSuccess(state, action){
            return {
                ...state,
                loading : false,
                editOrder : action.payload.order
            }
        },
        editOrderFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        getAllFoodsAdminRequest(state, action){
            return {
                ...state,
                loading : true
            }
        },
        getAllFoodsAdminSuccess(state, action){
            return {
                ...state,
                loading : false,
                adminFoods : action.payload.foods
            }
        },
        getAllFoodsAdminFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        editFoodRequest(state, action){
            return {
                ...state,
                loading : true
            }
        },
        editFoodSuccess(state, action){
            return {
                ...state,
                loading : false,
                editFood : action.payload.food
            }
        },
        editFoodFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        deleteFoodRequest(state, action){
            return {
                ...state,
                loading : true
            }
        },
        deleteFoodSuccess(state, action){
            return {
                ...state,
                loading : false
            }
        },
        deleteFoodFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        clearAdminError(state, action){
            return {
                ...state,
                error : null
            }
        }
    }
});

const { actions, reducer } = adminSlice;
export const { 
    getAllFoodsAdminRequest,
    getAllFoodsAdminSuccess,
    getAllFoodsAdminFail,
    editFoodRequest,
    editFoodSuccess,
    editFoodFail,
    deleteFoodRequest,
    deleteFoodSuccess,
    deleteFoodFail,
    getAllOrdersRequest,
    getAllOrdersSuccess,
    getAllOrdersFail,
    editOrderRequest,
    editOrderSuccess,
    editOrderFail,
    clearAdminError
 } = actions;
export default reducer;