import { createSlice } from '@reduxjs/toolkit';

const adminSlice = createSlice({
    name : 'admin',
    initialState : {
        loading : false,
        error : null,
        adminOrders : [],
        editOrder : {},
        adminFishes : [],
        editFish : {}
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
        getAllFishesAdminRequest(state, action){
            return {
                ...state,
                loading : true
            }
        },
        getAllFishesAdminSuccess(state, action){
            return {
                ...state,
                loading : false,
                adminFishs : action.payload.Fishs
            }
        },
        getAllFishesAdminFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        editFishRequest(state, action){
            return {
                ...state,
                loading : true
            }
        },
        editFishSuccess(state, action){
            return {
                ...state,
                loading : false,
                editFish : action.payload.Fish
            }
        },
        editFishFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        deleteFishRequest(state, action){
            return {
                ...state,
                loading : true
            }
        },
        deleteFishSuccess(state, action){
            return {
                ...state,
                loading : false
            }
        },
        deleteFishFail(state, action){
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
    getAllFishesAdminRequest,
    getAllFishesAdminSuccess,
    getAllFishesAdminFail,
    editFishRequest,
    editFishSuccess,
    editFishFail,
    deleteFishRequest,
    deleteFishSuccess,
    deleteFishFail,
    getAllOrdersRequest,
    getAllOrdersSuccess,
    getAllOrdersFail,
    editOrderRequest,
    editOrderSuccess,
    editOrderFail,
    clearAdminError
 } = actions;
export default reducer;