import { createSlice } from '@reduxjs/toolkit'; 

const authSlice = createSlice({
    name : 'auth',
    initialState : {
        loading : false,
        isAuthenticate : false,
        user : {},
        registerSuccess: false,
        error : null
    },
    reducers : {
        registerUserRequest(state, action){
            return {
                ...state,
                loading : true
            }
        },
        registerUserSuccess(state, action){
            return {
                ...state,
                loading : false,
                user : action.payload.user,
                registerSuccess : true
            }
        },
        registerUserFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        loginUserRequest(state, action){
            return {
                ...state,
                loading : true
            }
        },
        loginUserSuccess(state, action){
            return {
                ...state,
                loading : false,
                user : action.payload.user,
                isAuthenticate : true
            }
        },
        loginUserFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        loadUserRequest(state, action){
            return {
                ...state,
                loading : true,
            }
        },
        loadUserSuccess(state, action){
            return {
                ...state,
                loading : false,
                user : action.payload.user,
                isAuthenticate : true
            }
        },
        loadUserFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        logoutUserRequest(state, action){
            return {
                ...state,
                loading : true
            }
        },
        logoutUserSuccess(state, action){
            return {
                ...state,
                loading : false,
                isAuthenticate : false,
                message : 'Logout Successfully'
            }
        },
        logoutUserFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        forgotPasswordRequest(state, action){
            return{
                ...state,
                loading : true
            }
        },
        forgotPasswordSuccess(state, action){
            return {
                ...state,
                loading : false
            }
        },
        forgotPasswordFail(state, action){
            return{
                ...state,
                loading : false,
                error : action.payload
            }
        },
        resetPasswordRequest(state, action){
            return{
                ...state,
                loading : true
            }
        },
        resetPasswordSuccess(state, action){
            return {
                ...state,
                loading : false
            }
        },
        resetPasswordFail(state, action){
            return{
                ...state,
                loading : false,
                error : action.payload
            }
        },
        changePasswordRequest(state, action){
            return{
                ...state,
                loading : true
            }
        },
        changePasswordSuccess(state, action){
            return {
                ...state,
                loading : false
            }
        },
        changePasswordFail(state, action){
            return{
                ...state,
                loading : false,
                error : action.payload
            }
        },
        clearAuthError(state, action){
            return {
                ...state,
                error : null
            }
        }
    }
});

const { reducer, actions } = authSlice;

export const { registerUserRequest,
    registerUserSuccess,
    registerUserFail,
    loginUserRequest,
    loginUserSuccess,
    loginUserFail,
    loadUserRequest,
    loadUserSuccess,
    loadUserFail,
    logoutUserRequest,
    logoutUserSuccess,
    logoutUserFail,
    forgotPasswordRequest,
    forgotPasswordSuccess,
    forgotPasswordFail,
    resetPasswordRequest,
    resetPasswordSuccess,
    resetPasswordFail,
    changePasswordRequest,
    changePasswordSuccess,
    changePasswordFail,
    clearAuthError
 } = actions;

 export default reducer;