import {View, Text, StyleSheet} from 'react-native';
import React, {useEffect} from 'react';
import {COLORS, SIZES} from '../../theme/theme';
import LottieView from 'lottie-react-native';
import IMAGES from '../../assets/images/images';
import {useDispatch} from 'react-redux';
import {setAuthType, setLoggedIn} from '../../redux/authSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';

const RegistrationSuccess = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    setTimeout(() => {
      dispatch(setLoggedIn(true));
    }, 3000);
  }, []);

  return (
    <View style={styles.parentContainer}>
      <View style={styles.lottieContainer}>
        <LottieView
          source={IMAGES.successLottie}
          autoPlay
          loop
          style={{width: '100%', height: '100%'}}
        />
      </View>
      <Text style={styles.primaryText}>Thank you for registering!</Text>
      <Text style={styles.secondaryText}>
        Your account has been sent for approval once approved you will be
        notified over E-Mail or WhatsApp.
      </Text>
      <Text style={styles.secondaryText}>
        Until then you can explore our App.
      </Text>
    </View>
  );
};

export default RegistrationSuccess;

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SIZES.paddingX,
  },
  lottieContainer: {
    flex: 1 / 2,
    width: '100%',
  },
  primaryText: {
    color: COLORS.primary,
    fontSize: 23,
    fontWeight: '500',
    marginBottom: 10,
  },
  secondaryText: {
    color: COLORS.dullText,
    fontSize: 15,
    textAlign: 'center',
    paddingHorizontal: SIZES.paddingX,
  },
});
