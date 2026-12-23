import { changePasswordFail, changePasswordRequest, changePasswordSuccess, clearAuthError, forgotPasswordFail, forgotPasswordRequest, forgotPasswordSuccess, loadUserFail, loadUserRequest, loadUserSuccess, loginUserFail, loginUserRequest, loginUserSuccess, logoutUserFail, logoutUserRequest, logoutUserSuccess, registerUserFail, registerUserRequest, registerUserSuccess, resetPasswordFail, resetPasswordRequest, resetPasswordSuccess, updateProfileRequest, updateProfileSuccess, updateProfileFail, resetUpdateProfile } from '../slices/authSlice';
import axios from 'axios';

export const userRegister = (formData) => async(dispatch) => {
    try{
        dispatch(registerUserRequest());
        const config = {
            headers : {
                'Content-Type' : 'application/json'
            }
        }
        const { data } = await axios.post('/api/register', formData, config);
        dispatch(registerUserSuccess(data));
    }
    catch(error){
        dispatch(registerUserFail(error.response.data.message));
    }
}

export const userLogin = (formData) => async(dispatch) => {
    try{
        dispatch(loginUserRequest());
        const config = {
            headers : {
                'Content-Type' : 'application/json'
            }
        }
        const { data } = await axios.post('/api/login', formData, config);
        dispatch(loginUserSuccess(data));
    }
    catch(error){
        dispatch(loginUserFail(error.response.data.message));
    }
}

export const userLogout = () => async(dispatch) => {
    try{
        dispatch(logoutUserRequest());
        const { data } =  await axios.get('api/logout');
        dispatch(logoutUserSuccess(data));
    }
    catch(error){
        dispatch(logoutUserFail(error.response.data.message));
    }
}

export const myProfile = () => async(dispatch) => {
    try{
        dispatch(loadUserRequest());
        const { data } = await axios.get('/api/user/profile');
        dispatch(loadUserSuccess(data));
    }
    catch(error){
        console.log("Status:", error.response?.status);
        console.log("Message:", error.response?.data);
        if (error.response?.status === 401) {
        return; 
    }
        dispatch(loadUserFail(error.response.data.message));
    }
}

export const forgotPassword = (email) => async(dispatch) => {
    try{
        dispatch(forgotPasswordRequest());
        await axios.post('/api/password/forgot', {email});
        dispatch(forgotPasswordSuccess());
    }
    catch(error){
        dispatch(forgotPasswordFail(error.response.data.message));
    }
}

export const resetPassword = (token, formData) => async(dispatch) => {
    try{
        dispatch(resetPasswordRequest());
        await axios.post(`/api/password/reset/${token}`, formData);
        dispatch(resetPasswordSuccess());
    }
    catch(error){
        dispatch(resetPasswordFail(error.response.data.message));
    }
}

export const updatePassword = (formData) => async(dispatch) => {
    try{
        dispatch(changePasswordRequest());
        const config = {
            headers : {
                'Content-Type' : 'application/json'
            }
        }
        await axios.put('/api/password/change')
        dispatch(changePasswordSuccess());
    }
    catch(error){
        dispatch(changePasswordFail(error.response.data.message));
    }
}

export const clearUpdatePassword = () => (dispatch) => {
    dispatch(resetUpdatePassword());
};

export const updateProfile = (userData) => async(dispatch) => {
    try{
        dispatch(updateProfileRequest());
        const config = {
            headers : {
                'Content-Type':'application/json'
            }
        }
        const { data } = await axios.put('/api/update/profile', userData, config);
        dispatch(updateProfileSuccess(data));
    }
    catch(error){
        dispatch(updateProfileFail(error.response.data.message));
    }
}

export const clearUpdateProfile = () => (dispatch) => {
    dispatch(resetUpdateProfile());
};

export const clearAuthErrors = () => async(dispatch) => {
    dispatch(clearAuthError());
}