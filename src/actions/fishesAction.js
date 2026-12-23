import {
    getFishesRequest,
    getFishesSuccess,
    getFishesFail, clearFishesError
} from '../slices/fishesSlice';

import axios from 'axios';

export const fishesGet = (keyword, category) => async (dispatch) => {
    try {
        dispatch(getFishesRequest());
        let link = "/api/fishes"
        if(keyword){
            link+=`?keyword=${keyword}`;
        }
        if(category){
            link+=`?category=${category}`;
        }
        const { data } = await axios.get(link);
        console.log("API Response:", data);
        dispatch(getFishesSuccess(data));
    } catch (error) {
        console.log("API Error:", error);
        dispatch(
            getFishesFail(
                error.response?.data?.message || error.message
            )
        );
    }
};

export const clearFishesErrors = () => async(dispatch) =>{
    dispatch(clearFishesErrors());
}