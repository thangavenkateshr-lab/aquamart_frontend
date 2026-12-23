import { createAddressFail, createAddressRequest, createAddressSuccess, getAddressFail, getAddressRequest, getAddressSuccess } from '../slices/addressSlice';
import axios from 'axios';

export const addressCreate = (address) => async(dispatch) => {
    try {
        dispatch(createAddressRequest());
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        };
        const { data } = await axios.post(
            '/api/create/address',
            address,
            config
        );
        dispatch(createAddressSuccess(data));
    }
    catch(error) {
        dispatch(createAddressFail(
            error.response?.data?.message
        ));
    }
}

export const addressGet = () => async(dispatch) => {
    try{
        dispatch(getAddressRequest());
        const { data } = await axios.get('/api/address');
        dispatch(getAddressSuccess(data));
    }
    catch(error){
        dispatch(getAddressFail(error.response?.data?.message));
    }
}