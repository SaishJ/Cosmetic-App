import {View, Text, StyleSheet} from 'react-native';
import React, {useEffect} from 'react';
import {COLORS, SIZES} from '../../theme/theme';
import LottieView from 'lottie-react-native';
import IMAGES from '../../assets/images/images';
import {useDispatch} from 'react-redux';
import {setLoggedIn} from '../../redux/authSlice';

const UpdateSuccess = ({navigation}) => {
  const dispatch = useDispatch();

  useEffect(() => {
    setTimeout(() => {
      navigation.pop(2)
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
      <Text style={styles.primaryText}>Success!</Text>
      <Text style={styles.secondaryText}>
        Your account details have been updated successfully
      </Text>
    </View>
  );
};

export default UpdateSuccess;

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
