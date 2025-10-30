import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import React from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import {useNavigation} from '@react-navigation/native';
import SCREENS from '../../navigator/screens';
import IMAGES from '../../assets/images/images';

const HomeCategoryCard = ({item}) => {
  const navigation = useNavigation();

  const handlePress = () => {
    navigation.navigate(SCREENS.subCategory, {
      catName: item?.CATEGORY,
      catId: item?.ID,
    });  };

  return (
    <TouchableOpacity
      activeOpacity={SIZES.activeOpacity}
      style={styles.parentContainer}
      onPress={handlePress}
      >
      <ImageBackground
        style={styles.imageContainer}
        source={{uri:item?.IMGNAME}}
        resizeMode="cover"
      />
      <Text style={styles.itemName}>{item?.CATEGORY}</Text>
    </TouchableOpacity>
  );
};

export default HomeCategoryCard;

const styles = StyleSheet.create({
  parentContainer: {
    alignItems: 'center',
    gap: 10,
  },
  imageContainer: {
    width: 65,
    height: 65,
    borderRadius: 100,
    overflow: 'hidden',
  },
  itemName: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.dullText,
    fontSize: 13,
  },
});
