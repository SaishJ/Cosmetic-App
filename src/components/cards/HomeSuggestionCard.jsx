import {Text, StyleSheet, ImageBackground, Pressable} from 'react-native';
import React from 'react';
import {COLORS, FONTS} from '../../theme/theme';
import SCREENS from '../../navigator/screens';
import {useNavigation} from '@react-navigation/native';

const HomeSuggestionCard = ({image, title, subTitle, subCatId}) => {
  const navigation = useNavigation();

  const handlePress = () => {
    navigation.navigate(SCREENS.productListing, {
      title: title,
      subCatId: subCatId,
      sortBy: 'prd_code',
    });
  };

  return (
    <Pressable style={styles.parentContainer} onPress={handlePress}>
      <ImageBackground
        source={{uri: image}}
        style={styles.imageStyle}
        resizeMode="contain"
      />
      <Text style={styles.titleText}>{title}</Text>
      {subTitle && <Text style={styles.subTitle}>{subTitle}</Text>}
    </Pressable>
  );
};

export default HomeSuggestionCard;

const styles = StyleSheet.create({
  parentContainer: {
    padding: 6,
    // flex: 1,
    backgroundColor: '#FFFFFF',
    width: '46.8%',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,
    elevation: 5,
    borderRadius: 10,
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
    alignItems: 'center',
  },
  imageStyle: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 10,
    borderTopLeftRadius: 107,
    borderTopRightRadius: 107,
    overflow: 'hidden',
    marginBottom: 5,
    backgroundColor: COLORS.dullBg,
  },
  titleText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 18,
  },
  subTitle: {
    fontFamily: FONTS.robotoLight,
    fontSize: 13,
    color: COLORS.primary,
    marginBottom: 5,
  },
});
