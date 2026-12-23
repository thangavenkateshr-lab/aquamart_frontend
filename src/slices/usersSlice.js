import { createSlice } from '@reduxjs/toolkit';

const usersSlice = createSlice({
    name : 'users',
    initialState : {
        loading : false,
        users : [],
        error : null
    },
    reducers : {
        getAllUsersRequest(state, action){
            return {
                ...state,
                loading : true
            }
        },
        getAllUsersSuccess(state, action){
            return {
                ...state,
                loading : false,
                users : action.payload.users
            }
        },
        getAllUsersFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        deleteUserRequest(state, action){
            return {
                ...state,
                loading : true
            }
        },
        deleteUserSuccess(state, action){
            return {
                ...state,
                loading : false
            }
        },
        deleteUserFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        clearUsersError(state, action){
            return {
                ...state,
                error : null
            }
        }
    }
})

const { actions, reducer } = usersSlice;

export const { getAllUsersRequest, 
    getAllUsersSuccess, 
    getAllUsersFail, 
    clearUsersError,
    deleteUserRequest,
    deleteUserSuccess,
    deleteUserFail
 } = actions;

export default reducer;