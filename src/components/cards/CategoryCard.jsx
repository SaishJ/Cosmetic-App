import {View, Text, Pressable, StyleSheet} from 'react-native';
import React from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import FastImage from 'react-native-fast-image';

const CategoryCard = ({title, image, onPress}) => {
  return (
    <View style={styles.parentContainer}>
      <Pressable activeOpacity={SIZES.activeOpacity} onPress={onPress}>
        <View style={styles.imageContainer}>
          <FastImage
            source={{uri: image}}
            style={styles.image}
            resizeMode="cover"
          />
        </View>
        <Text style={styles.text}>{title}</Text>
      </Pressable>
    </View>
  );
};

export default CategoryCard;

const styles = StyleSheet.create({
  parentContainer: {
    width: '50%',
    alignItems: 'center',
    marginBottom: 40,
    paddingHorizontal: 18,
  },
  imageContainer: {
    aspectRatio: 1,
    width: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.dullBg,
    borderRadius: 15,
    overflow: 'hidden',
  },
  text: {
    textAlign: 'center',
    marginTop: 13,
    fontSize: 16,
    fontFamily: FONTS.robotoLight,
  },
});
