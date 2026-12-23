import { createSlice } from '@reduxjs/toolkit';

const wishSlice = createSlice({
    name : 'wishlist',
    initialState : {
        loading : false,
        wishLists : [],
        error : null
    },
    reducers : {
        createWishListRequest(state, action){
            return {
                ...state,
                error : null,
                loading : true
            }
        },
        createWishListSuccess(state, action){
            return {
                ...state,
                loading : false,
                error : null,
                wishList : action.payload.wishList
            }
        },
        createWishListFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        getWishListsRequest(state, action){
            return {
                ...state,
                loading : true,
                error : null
            }
        },
        getWishListsSuccess(state, action){
            return {
                ...state,
                loading : false,
                wishLists : action.payload.wishLists,
                error : null
            }
        },
        getWishListsFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        deleteWishListRequest(state, action) {
            return {
                ...state,
                loading : true,
                error : null
            }
        },
        deleteWishListSuccess(state, action){
            state.loading = false;
            state.error = null;
            state.wishLists = state.wishLists.filter((wishList) => wishList._id != action.payload);
        },
        deleteWishListFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        clearWishError(state, action){
            return {
                ...state,
                error : null
            }
        }
    }
});

const { reducer, actions } = wishSlice;

export const { createWishListRequest,
    createWishListSuccess,
    createWishListFail,
    getWishListsRequest,
    getWishListsSuccess,
    getWishListsFail,
    deleteWishListRequest,
    deleteWishListSuccess,
    deleteWishListFail,
    clearWishError
 } = actions;

 export default reducer;