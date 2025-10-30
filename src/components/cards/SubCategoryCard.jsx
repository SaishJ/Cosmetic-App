import {View, Text, Pressable, StyleSheet} from 'react-native';
import React, {useState} from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import IMAGES from '../../assets/images/images';
import FastImage from 'react-native-fast-image';

const SubCategoryCard = ({title, image, onPress}) => {
  return (
    <View style={styles.parentContainer}>
      <Pressable
        activeOpacity={SIZES.activeOpacity}
        onPress={onPress}
        style={styles.imageContainer}>
        <View style={styles.shadow}>
          <FastImage
            source={{uri: image}}
            style={styles.image}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.text}>{title}</Text>
      </Pressable>
    </View>
  );
};

export default SubCategoryCard;

const styles = StyleSheet.create({
  parentContainer: {
    width: '50%',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginVertical: 20,
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  shadow: {
    borderRadius: 20,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.21,
    shadowRadius: 7.68,
    elevation: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '70%',
    aspectRatio: 1,
    backgroundColor: '#FFFFFF',
  },
  image: {
    backgroundColor: COLORS.dullBg,
    borderRadius: 15,
    overflow: 'hidden',
    width: '100%',
    height: '100%',
  },
  text: {
    textAlign: 'center',
    marginTop: 13,
    fontSize: 15,
    fontFamily: FONTS.robotoLight,
  },
});
