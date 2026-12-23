import axios from 'axios';
import { clearWishError, createWishListFail, createWishListRequest, createWishListSuccess, deleteWishListFail, deleteWishListRequest, deleteWishListSuccess, getWishListsFail, getWishListsRequest, getWishListsSuccess } from '../slices/wishSlice';

export const getAllWishLists = () => async (dispatch) => {
    try {
        dispatch(getWishListsRequest());
        const { data } = await axios.get('/api/wishlists')
        dispatch(getWishListsSuccess(data));
    }
    catch (error) {
        dispatch(getWishListsFail(error.response?.data?.message));
    }
}

export const addWishLists = (id) => async (dispatch) => {
    try {
        dispatch(createWishListRequest());
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        }
        const { data } = await axios.post('/api/create/wishList', { id }, config)
        dispatch(createWishListSuccess(data))
    }
    catch (error) {
        dispatch(createWishListFail(error.response?.data?.message));
    }
}

export const deleteWishList = (id) => async (dispatch) => {
    console.log(id);
    try {
        dispatch(deleteWishListRequest())
        const { data } = await axios.delete('/api/wishlist/delete', {
            data: { id },
            headers: {
                'Content-Type': 'application/json'
            }
        })
        dispatch(deleteWishListSuccess(data.id))
    }
    catch (error) {
        dispatch(deleteWishListFail(error.response?.data?.message));
    }
}

export const clearErrorWish = () => async(dispatch) => {
    dispatch(clearWishError());
}