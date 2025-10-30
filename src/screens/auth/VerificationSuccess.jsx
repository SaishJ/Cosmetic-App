import {View, Text, StyleSheet} from 'react-native';
import React, {useEffect} from 'react';
import {COLORS, SIZES} from '../../theme/theme';
import IMAGES from '../../assets/images/images';
import LottieView from 'lottie-react-native';
import SCREENS from '../../navigator/screens';

const VerificationSuccess = ({navigation}) => {
  useEffect(() => {
    setTimeout(() => {
      navigation.replace(SCREENS.addBusinessDetailsScreen);
    }, 2500);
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
      <Text style={styles.primaryText}>Verification Successful</Text>
      <Text style={styles.secondaryText}>
        Great! Let’s proceed to the next part of the registration
      </Text>
    </View>
  );
};

export default VerificationSuccess;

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
    marginBottom: '15%',
  },
});
