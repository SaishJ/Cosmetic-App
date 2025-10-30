import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  View,
  Image,
  TouchableOpacity,
} from 'react-native';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import IMAGES from '../../assets/images/images';
import {useNavigation} from '@react-navigation/native';
import SCREENS from '../../navigator/screens';
import FastImage from 'react-native-fast-image';

const CheckoutCard = ({item}) => {
  const navigation = useNavigation();

  const handlePress = () => {
    navigation.navigate(SCREENS.productDetail, {
      title: item.PRD_NAME,
      prdId: item?.PRD_CODE,
    });
  };

  return (
    <Pressable style={styles.parentContainer} onPress={handlePress}>
      <FastImage
        source={{uri: item?.TIMG || item?.IMAGE}}
        style={styles.image}
        resizeMode="contain"
      />
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>{item?.PRD_NAME}</Text>
        {item?.COUPAN_CODE && item?.COUPAN_CODE?.length > 0 && (
          <TouchableOpacity
            activeOpacity={SIZES.activeOpacity}
            onPress={() => {}}
            style={styles.buttonStyle}>
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 4}}>
              <Image
                source={IMAGES.couponIcon}
                style={{width: 18, height: 12}}
              />
              <Text style={styles.textStyle}>{item?.COUPAN_CODE}</Text>
            </View>
          </TouchableOpacity>
        )}
      </View>
      <Text style={styles.quantityText}>x{item?.QUANTITY}</Text>

      <View style={styles.priceContainer}>
        {item?.COUPAN_CODE && item?.COUPAN_CODE?.length > 0 ? (
          <Text style={styles.strikePrice}>
            {' '}
            ₹{parseInt(item?.RATE) * parseInt(item.QUANTITY)}
          </Text>
        ) : null}
        <Text
          style={[
            styles.priceText,
            {
              color:
                item?.COUPAN_CODE && item?.COUPAN_CODE?.length > 0 && '#00A125',
            },
          ]}>
          ₹{item?.AMOUNT}
        </Text>
      </View>
    </Pressable>
  );
};

export default CheckoutCard;

const styles = StyleSheet.create({
  parentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#F2F4F9',
    paddingVertical: 7,
    justifyContent: 'space-between',
    gap: 10,
  },
  image: {
    width: '30%',
    aspectRatio: 1,
    borderRadius: 5,
  },
  titleContainer: {
    width: '25%',
    gap: 6,
  },
  buttonStyle: {
    backgroundColor: '#FF6C86',
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#a9102b',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,
    elevation: 5,
    paddingHorizontal: 8,
  },
  textStyle: {
    color: '#FFFFFF',
    fontFamily: FONTS.robotoLight,
    fontSize: 12,
    textTransform: 'uppercase',
  },
  titleText: {
    fontFamily: FONTS.robotoLight,
    // flex: 1,
    // marginLeft:10
  },
  priceContainer: {
    width: '15%',
    fontFamily: FONTS.robotoLight,
  },
  strikePrice: {
    fontFamily: FONTS.robotoLight,
    textAlign: 'center',
    color: COLORS.dullText,
    textDecorationLine: 'line-through',
    textDecorationColor: COLORS.dullText,
  },
  priceText: {
    textAlign: 'center',
    fontFamily: FONTS.robotoMedium,
  },
  quantityText: {
    width: '10%',
    textAlign: 'center',
    fontFamily: FONTS.robotoLight,
  },
});
