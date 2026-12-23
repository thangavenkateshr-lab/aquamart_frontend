import { getFishRequest, getFishSuccess, getFishFail } from '../slices/fishSlice';
import axios from 'axios';
export const fishGet = (id) => async (dispatch) => {
    try {
        dispatch(getFishRequest());
        const { data } = await axios.get(`/api/fish/${id}`);
        console.log("API Response:", data);
        dispatch(getFishSuccess(data));
    } catch (error) {
        console.log("API Error:", error);
        dispatch(
            getFishFail(
                error.response?.data?.message || error.message
            )
        );
    }
};