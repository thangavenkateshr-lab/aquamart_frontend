import axios from "axios";
import {
    createReviewFail,
    createReviewRequest,
    createReviewSuccess,
    reviewsDeleteFail,
    reviewsDeleteRequest,
    reviewsDeleteSuccess,
    reviewsGetFail,
    reviewsGetRequest,
    reviewsGetSuccess
} from "../slices/reviewSlice";

export const reviewCreate = (formData) => async (dispatch) => {
    try {
        dispatch(createReviewRequest());
        const config = {
            headers: {
                "Content-Type": "application/json"
            }
        };
        const { data } = await axios.post("/api/create/reviews", formData, config);
        dispatch(createReviewSuccess(data));
    } 
    catch (error) {
        dispatch(createReviewFail(error.response?.data?.message || error.message));
    }
};

export const reviewsGet = (id) => async (dispatch) => {
    try {
        dispatch(reviewsGetRequest());
        const { data } = await axios.get(`/api/get/reviews/${id}`);
        dispatch(reviewsGetSuccess(data));
    } 
    catch (error) {
        dispatch(reviewsGetFail(error.response?.data?.message || error.message));
    }
};

export const reviewDelete = (id) => async (dispatch) => {
    try {
        dispatch(reviewsDeleteRequest());
        const { data } = await axios.delete(`/api/delete/review/${id}`);
        dispatch(reviewsDeleteSuccess(data));
    }
    catch (error) {
        dispatch(reviewsDeleteFail(error.response?.data?.message || error.message));
    }
};