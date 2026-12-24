import { configureStore, combineReducers } from '@reduxjs/toolkit';
import fishesReducer from './slices/fishesSlice'
import fishReducer from './slices/fishSlice'
import authReducer from './slices/authSlice'
import orderReducer from './slices/orderSlice'
import wishReducer from './slices/wishSlice'
import usersReducer from './slices/usersSlice'
import reviewReducer from './slices/reviewSlice'
import cartReducer from './slices/cartSlice'
import addressReducer from './slices/addressSlice'
import adminReducer from './slices/adminSlice'

const reducer = combineReducers({
    fishesState : fishesReducer,
    fishState : fishReducer,
    authState : authReducer,
    orderState : orderReducer,
    wishState : wishReducer,
    usersState : usersReducer,
    reviewsState : reviewReducer,
    cartState : cartReducer,
    addressState : addressReducer,
    adminState : adminReducer
})

const store = configureStore({
    reducer
});

export default store;