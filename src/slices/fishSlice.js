import { createSlice } from '@reduxjs/toolkit';

const fishSlice = createSlice({
    name : 'fish',
    initialState : {
        loading : false,
        fish : {}
    },
    reducers : {
        getFishRequest(state, action){
            return {
                ...state,
                loading : true
            }
        },
        getFishSuccess(state, action){
            return {
                ...state,
                loading : false,
                fish : action.payload.fish
            }
        },
        getFishFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        }
    }
});

const { reducer, actions } = fishSlice;
export const { getFishRequest, getFishSuccess, getFishFail } = actions;
export default reducer;