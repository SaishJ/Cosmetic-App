import React, {useEffect, useState} from 'react';
import AuthNavigator from './AuthNavigator';
import SplashScreen from '../screens/splash/SplashScreen';
import AppNavigator from './AppNavigator';
import {useSelector} from 'react-redux';
import Update from '../screens/shared/Update';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {setAuthType, setIsInfluencer, setLoggedIn} from '../redux/authSlice';
import {useDispatch} from 'react-redux';
import {setAuthHeaders} from '../axios/instance';
import {useQuery} from '@tanstack/react-query';
import VersionInfo from 'react-native-version-info';
import apis from '../axios/apis';

const Navigation = () => {
  const auth = useSelector(state => state.auth);
  const [showSplashScreen, setShowSplashScreen] = useState(true);
  const dispatch = useDispatch();
  const [isNewVersionAvl, setIsNewVersionAvl] = useState(false);
  const [updateContent, setUpdateContent] = useState(false);

  const {
    data: userData,
    refetch,
    error,
  } = useQuery({
    queryKey: ['userDetails'],
    queryFn: () => apis.getUserDetails(),
    enabled: false,
    refetchOnMount: false,
  });

  useEffect(() => {
    if (userData?.data) {
      if (userData?.data[0]?.STATUS === '1') {
        console.log(userData?.data);
        dispatch(setAuthType(userData?.data[0].USERTYPE));
        dispatch(setIsInfluencer(userData?.data[0].INFLUENCER === '1'));
        dispatch(setLoggedIn(true));
      }
      setShowSplashScreen(false);
    }
  }, [userData]);

  const handleLogIn = async () => {
    try {
      const isLoggedIn = await AsyncStorage.getItem('isLoggedIn');
      if (isLoggedIn === 'true') {
        const authToken = await AsyncStorage.getItem('authToken');
        const mobNo = await AsyncStorage.getItem('mobNo');
        setAuthHeaders(authToken, mobNo);
        refetch();
      } else {
        setShowSplashScreen(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleVersionCheck = async () => {
    try {
      const OS = Platform.OS;
      const currentAppVersion = VersionInfo.appVersion;
      let {data} = await apis.getAppVersionInfo('667c44bf0bd4d81aa47a2525');
      let {androidUpdateContent, androidVersion, iosUpdateContent, iosVersion} =
        data?.data;
      if (
        (OS == 'android' && currentAppVersion < androidVersion) ||
        (OS == 'ios' && currentAppVersion < iosVersion)
      ) {
        setUpdateContent(
          OS === 'ios' ? iosUpdateContent : androidUpdateContent,
        );
        setIsNewVersionAvl(true);
        setShowSplashScreen(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    handleLogIn();
    handleVersionCheck();
  }, []);

  if (showSplashScreen) {
    return <SplashScreen setShowSplashScreen={setShowSplashScreen} />;
  }

  if (isNewVersionAvl && !showSplashScreen) {
    return <Update updateText={updateContent} />;
  }
  // return <AuthNavigator />;
  return auth.isLoggedIn ? <AppNavigator /> : <AuthNavigator />;
};

export default Navigation;
