import {Text, StyleSheet, Pressable} from 'react-native';
import React, {useState} from 'react';
import {COLORS, FONTS} from '../../theme/theme';
import IMAGES from '../../assets/images/images';
import FastImage from 'react-native-fast-image';

const OfferCard = ({image, title, percentage, handlePress}) => {
  return (
    <Pressable style={styles.parentContainer} onPress={handlePress}>
      <FastImage
        source={{uri:image}}
        resizeMode="contain"
        style={styles.imageContainer}
      />
      <Text style={styles.titleText}>{title}</Text>
      <Text style={styles.subTitleText}>{percentage}</Text>
    </Pressable>
  );
};

export default OfferCard;

const styles = StyleSheet.create({
  parentContainer: {
    padding: 5,
    flexGrow: 1,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.16,
    shadowRadius: 1.51,
    elevation: 5,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
  },
  imageContainer: {
    marginBottom: 15,
    width: '100%',
    aspectRatio: 1,
    alignItems: 'center',
    backgroundColor: COLORS.dullBg,
    borderRadius: 20,
  },
  titleText: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.primaryText,
    textAlign: 'center',
    fontSize: 14,
  },
  subTitleText: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.primary,
    fontSize: 17,
    marginVertical: 7,
  },
});
