import {View, Text, StyleSheet, Dimensions} from 'react-native';
import React from 'react';
import {FONTS} from '../theme/theme';
import IMAGES from '../assets/images/images';
import FastImage from 'react-native-fast-image';

const windowWidth = Dimensions.get('window').width;
const NoDataAvl = ({label}) => {
  return (
    <View style={styles.parentContainer}>
      <FastImage source={IMAGES.empty} style={styles.imgStyle} />
      <Text style={styles.labelStyle}>{label}</Text>
    </View>
  );
};

export default NoDataAvl;

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
    alignItems: 'center',
    gap: 10,
    marginTop: 20,
    width: '100%',
  },
  labelStyle: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 15,
  },
  imgStyle: {
    width: windowWidth,
    height: windowWidth,
  },
});
