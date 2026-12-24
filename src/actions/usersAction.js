import axios from 'axios'
import { getAllUsersFail, getAllUsersRequest, getAllUsersSuccess } from '../slices/usersSlice';

export const allUsersGet = () => async(dispatch) => {
    try{
        dispatch(getAllUsersRequest());
        const { data } = await axios.get('/api/get/users');
        dispatch(getAllUsersSuccess(data))
    }
    catch(error){
        dispatch(getAllUsersFail(error.response.data.message));
    }
}