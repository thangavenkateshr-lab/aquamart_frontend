import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        loading: false,
        cart: {},
        carts: [],
        error: null
    },
    reducers: {
        addToCartRequest(state, action) {
            return {
                ...state,
                loading: true
            }
        },
        addToCartSuccess(state, action) {
            return {
                ...state,
                loading: false,
                cart: action.payload.cart
            }
        },
        addToCartFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        },
        getAllCartsRequest(state, action) {
            return {
                ...state,
                loading: true,
            }
        },
        getAllCartsSuccess(state, action) {
            return {
                ...state,
                loading: false,
                carts: action.payload.carts
            }
        },
        getAllCartsFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        },
        updateCartRequest(state, action) {
            return {
                ...state,
                loading: true,
            }
        },
        updateCartSuccess(state, action) {
            state.loading = false;
            state.carts = state.carts.map((item) =>
                item._id === action.payload.cart._id
                    ? {
                        ...item,
                        quantity: action.payload.cart.quantity
                    }
                    : item
            );
        },
        updateCartFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        },
        clearAllCartsError(state, action) {
            return {
                ...state,
                error: null
            }
        },
        deleteCartRequest(state, action) {
            return {
                ...state,
                loading: true
            }
        },
        deleteCartSuccess(state, action) {
            state.loading = false;
            state.carts = state.carts.filter((cart) => cart._id !== action.payload)
        },
        deleteCartFail(state, action) {
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        }
    }
});

const { reducer, actions } = cartSlice;

export const { addToCartRequest,
    addToCartSuccess,
    addToCartFail,
    clearAllCartsError,
    getAllCartsRequest,
    getAllCartsSuccess,
    getAllCartsFail,
    updateCartRequest,
    updateCartSuccess,
    updateCartFail,
    deleteCartRequest,
    deleteCartSuccess,
    deleteCartFail
} = actions;

export default reducer;