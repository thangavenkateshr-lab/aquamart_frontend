import { createSlice } from "@reduxjs/toolkit";

const reviewSlice = createSlice({
    name: "reviews",
    initialState: {
        loading: false,
        reviews: [],
        error: null
    },
    reducers: {
        createReviewRequest(state) {
            state.loading = true;
            state.error = null;
        },
        createReviewSuccess(state, action) {
            state.loading = false;
            state.reviews = action.payload.reviews;
        },
        createReviewFail(state, action) {
            state.loading = false;
            state.error = action.payload;
        },
        reviewsGetRequest(state) {
            state.loading = true;
            state.error = null;
        },
        reviewsGetSuccess(state, action) {
            state.loading = false;
            state.reviews = action.payload.reviews;
        },
        reviewsGetFail(state, action) {
            state.loading = false;
            state.error = action.payload;
        },
        reviewsDeleteRequest(state) {
            state.loading = true;
            state.error = null;
        },
        reviewsDeleteSuccess(state, action) {
            state.loading = false;
            state.reviews = action.payload.reviews;
        },
        reviewsDeleteFail(state, action) {
            state.loading = false;
            state.error = action.payload;
        }
    }
});

export const {
    createReviewRequest,
    createReviewSuccess,
    createReviewFail,
    reviewsGetRequest,
    reviewsGetSuccess,
    reviewsGetFail,
    reviewsDeleteRequest,
    reviewsDeleteSuccess,
    reviewsDeleteFail
} = reviewSlice.actions;

export default reviewSlice.reducer;