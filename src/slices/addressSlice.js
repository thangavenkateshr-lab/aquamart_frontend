import { createSlice } from '@reduxjs/toolkit';

const addressSlice = createSlice({
    name : 'address',
    initialState : {
        loading : false,
        address : {},
        error : null
    },
    reducers : {
        createAddressRequest(state, action){
            return {
                ...state,
                loading : true,
                error : null
            }
        },
        createAddressSuccess(state, action){
            return {
                ...state,
                loading : false
            }
        },
        createAddressFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        getAddressRequest(state, action){
            return {
                ...state,
                loading : true,
                error : null
            }
        },
        getAddressSuccess(state, action){
            return {
                ...state,
                loading : false,
                address : action.payload.address
            }
        },
        getAddressFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        }
    }
});

const { reducer, actions } = addressSlice;

export const { createAddressRequest,
    createAddressSuccess,
    createAddressFail,
    getAddressRequest,
    getAddressSuccess,
    getAddressFail
 } = actions;

export default reducer;