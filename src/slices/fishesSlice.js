import { createSlice } from '@reduxjs/toolkit';

const fishesSlice = createSlice({
    name : 'fishes',
    initialState : {
        loading : false,
        fishes : [],
        error : null
    },
    reducers : {
        getFishesRequest(state, action){
            return {
                ...state,
                loading : true,
                fishes : [],
                error : null
            }
        },
        getFishesSuccess(state, action){
            return {
                ...state,
                loading : false,
                fishes : action.payload.fishes,
                error : null
            }
        },
        getFishesFail(state, action){
            return {
                ...state,
                loading : false,
                error : action.payload
            }
        },
        clearFishesError(state, action){
            return {
                ...state,
                error : null
            }
        }
    }
});

const { reducer, actions } = fishesSlice;

export const { getFishesRequest, getFishesSuccess, getFishesFail, clearFishesError } = actions;

export default reducer;