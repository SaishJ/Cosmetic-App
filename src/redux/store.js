import {configureStore} from '@reduxjs/toolkit';
import authReducer from './authSlice';
import shadeReducer from './shadeSlice';

export const store = configureStore({
  reducer: {auth: authReducer, shades: shadeReducer},
});
