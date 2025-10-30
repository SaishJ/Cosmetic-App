import AsyncStorage from '@react-native-async-storage/async-storage';
import {createSlice} from '@reduxjs/toolkit';
import {OneSignal} from 'react-native-onesignal';

const initialState = {
  isLoggedIn: false,
  authType: '0',
  isGuestUser: false,
  isInfluencer: false,
  screenName: 1, // 1- Home, 2 - Category, 3 - Offers, 4 - My Orders
  showDeal: true,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoggedIn: (state, action) => {
      console.log(action.payload);
      state.isLoggedIn = action.payload;
    },
    setAuthType: (state, action) => {
      state.authType = action.payload;
    },
    setIsInfluencer: (state, action) => {
      state.isInfluencer = action.payload;
    },
    setScreenName: (state, action) => {
      state.screenName = action.payload;
    },
    setShowDeal: (state, action) => {
      state.showDeal = action.payload;
    },
    logout: (state, action) => {
      OneSignal.logout();
      AsyncStorage.clear();
      return {...initialState};
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  setAuth,
  setLoggedIn,
  setUserDetails,
  setAuthType,
  setIsInfluencer,
  setScreenName,
  setShowDeal,
  logout,
} = authSlice.actions;

export default authSlice.reducer;
