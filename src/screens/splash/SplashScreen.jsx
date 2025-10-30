import {
  StatusBar,
  StyleSheet,
  ImageBackground,
  Image,
  View,
} from 'react-native';
import React from 'react';
import IMAGES from '../../assets/images/images';


const SplashScreen = () => {
  
  return (
    <View style={styles.parenContainer}>
      <StatusBar translucent />
      <ImageBackground style={styles.bgImage} source={IMAGES.splashScreen}>
        <Image source={IMAGES.shillsprofessional} />
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  parenContainer: {
    flex: 1,
  },
  bgImage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SplashScreen;
