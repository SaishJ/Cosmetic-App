import {View, Text, StyleSheet, Pressable} from 'react-native';
import React, {useState, memo} from 'react';
import {COLORS, FONTS} from '../../theme/theme';
import QuantityInput from '../inputs/QuantityInput';
import {useSelector} from 'react-redux';
import {RadioButton} from 'react-native-paper';
import IMAGES from '../../assets/images/images';
import FastImage from 'react-native-fast-image';

const ShadeCard = memo(
  ({
    image,
    title,
    id,
    shadeMinOrderQnty,
    handleQuantityChangeProp,
    quantity,
    isSelected,
    handleSingleShade,
    handleShowImage,
    inStock,
    avlQuantity
  }) => {

    const {authType} = useSelector(state => state.auth);

    const handleQuantityChange = newQuantity => {
      if (newQuantity < 0) return;
      if (newQuantity > avlQuantity) {
        return Toast.show({type: 'error', text1: 'No More Quantity Available'});
      }
      handleQuantityChangeProp(id, newQuantity);
    };

    const handleShadeChange = () => {
      handleSingleShade(id);
    };

    return (
      <View style={styles.parentContainer}>
        <Pressable
          style={styles.shadeContainer}
          onPress={() => handleShowImage({uri: image})}>
          <FastImage
            source={{uri: image}}
            style={styles.shadeImage}
          />
          <Text style={styles.titleText}>{title}</Text>
        </Pressable>
      { inStock? <>
          {authType === '1' ? (
            <QuantityInput
              handleQuantityChange={handleQuantityChange}
              quantity={quantity || 0}
              step={shadeMinOrderQnty || 1}
            />
          ) : (
            <RadioButton.Android
              status={isSelected ? 'checked' : 'unchecked'}
              onPress={handleShadeChange}
            />
          )}
        </>:<Text style={styles.comingText}>Coming Soon</Text>}
      </View>
    );
  },
);
export default ShadeCard;

const styles = StyleSheet.create({
  parentContainer: {
    backgroundColor: '#FFFFFF',
    padding: 15,

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,
    elevation: 5,
    flexDirection: 'row',
    borderRadius: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shadeContainer: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
  },
  shadeImage: {
    width: 60,
    aspectRatio: 1,
    resizeMode: 'cover',
    borderRadius: 10,
  },
  titleText: {
    fontFamily: FONTS.robotoLight,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityText: {
    fontFamily: FONTS.robotoMedium,
    minWidth: 30,
    textAlign: 'center',
    fontSize: 15,
  },
  quantityBtn: {
    backgroundColor: COLORS.dullBg,
    borderRadius: 7,
    padding: 2,
  },
  comingText:{
    fontFamily:FONTS.robotoMedium,
    fontSize:14,
    color:COLORS.primary
  }
});
