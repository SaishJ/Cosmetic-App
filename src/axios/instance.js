import axios from 'axios';
import apis from './apis';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {store} from '../redux/store';
import { logout } from '../redux/authSlice';
import Toast from 'react-native-toast-message';

export const primeInstance = axios.create({
  baseURL: 'https://shills.azurewebsites.net/api',
});

export const securedPrimeInstace = axios.create({
  baseURL: 'https://shills.azurewebsites.net/api',
});

export const setAuthHeaders = (token, mobNo) => {
  console.log(token, mobNo);
  securedPrimeInstace.defaults.headers.ApiToken = token;
  securedPrimeInstace.defaults.headers.mobno = mobNo;
};

export const remoteAuthHeaders = () => {
  delete primeInstance.defaults.headers.ApiToken;
  delete primeInstance.defaults.headers.mobNo;
};

const refreshToken = async () => {
  try {
    const mobNo = await AsyncStorage.getItem('mobNo');
    let {data} = await apis.refreshToken(mobNo);
    let authToken = data[0]?.authtoken;
    setAuthHeaders(authToken, mobNo);
    await AsyncStorage.setItem('authToken', authToken);
    return authToken;
  } catch (error) {
    console.log(error);
  }
};

securedPrimeInstace.interceptors.response.use(
  async response => {
    let statusCode = response?.data[0]?.result;
    let message = response?.data[0]?.message;

    if (
      statusCode == 0 &&
      message?.trim()?.toLowerCase()?.includes('invalid token')
    ) {
      store.dispatch(logout());
      Toast.show({
        type: 'error',
        text1: "Session Expired. Please login again",
      });
      response.data[0].message = "Session Expired. Please login again"
      return response;
    }

    if (statusCode !== 2) {
      return response;
    }
    console.log('token expired');
    let authToken = await refreshToken();
    const responseConfig = {...response.config};
    responseConfig.headers.ApiToken = authToken;
    let newData = await axios.request(response.config);
    console.log(newData?.data);
    return newData;
  },
  error => {
    return Promise.reject(error);
  },
);
