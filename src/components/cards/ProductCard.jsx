import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import React, {useCallback, useState} from 'react';
import Icon from 'react-native-vector-icons/AntDesign';
import {COLORS, FONTS} from '../../theme/theme';
import ContainedButton from '../buttons/ContainedButton';
import {AirbnbRating} from 'react-native-ratings';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import SCREENS from '../../navigator/screens';
import {useMutation, useQueryClient} from '@tanstack/react-query';
import apis from '../../axios/apis';
import useErrorHandler from '../../hooks/useErrorHandler';
import Toast from 'react-native-toast-message';
import {useDispatch, useSelector} from 'react-redux';
import {resetShades, setProductData} from '../../redux/shadeSlice';
import FastImage from 'react-native-fast-image';

const ProductCard = ({item, additionalParentContainerStyles, defaultFav}) => {
  const navigation = useNavigation();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const {handleError} = useErrorHandler();
  const [isFavourite, setIsFavourite] = useState();
  const {isGuestUser} = useSelector(state => state.auth);
  const {authType} = useSelector(state => state.auth);

  useFocusEffect(
    useCallback(() => {
      if (defaultFav === true) {
        return setIsFavourite(true);
      }
      const favPrd = queryClient.getQueryData(['wishlist'])?.data;
      const isFav = favPrd?.some(_prd => _prd.PRD_CODE == item?.PRD_CODE);
      if (isFav) {
        setIsFavourite(true);
      } else {
        setIsFavourite(false);
      }
    }, []),
  );

  const handleSuccess = ([response]) => {
    setIsFavourite(!isFavourite);
    queryClient.invalidateQueries({queryKey: ['wishlist']});
  };

  const {mutate: wishlistMutate} = useMutation({
    mutationKey: ['addWishlist'],
    mutationFn: payload => apis.addToWishlist(payload),
    onSuccess: ({data}) => handleSuccess(data),
    onError: error => handleError(error),
  });

  const handleAddToCartSuccess = ([response]) => {
    if (response.result == 1) {
      queryClient.invalidateQueries({queryKey: ['cart']});
      return Toast.show({
        type: 'success',
        text1: 'Product added to cart successfully',
      });
    }
    return Toast.show({
      type: 'error',
      text1: response?.message,
    });
  };

  const {mutate: addToCartMutation, isPending: addToCartPending} = useMutation({
    mutationKey: ['addToCart'],
    mutationFn: payload => apis.addToCart(payload),
    onSuccess: ({data}) => handleAddToCartSuccess(data),
    onError: error => handleError(error),
  });

  const handleAddToCartPress = () => {
    // check if item is in stock
    if (Number(item?.CLBAL) <= 0) {
      return Toast.show({type: 'error', text1: 'Product is not in stock'});
    }

    const cartItems = queryClient.getQueryData(['cart'])?.data;
    // check if item already present in cart
    if (cartItems?.some(_item => _item.PRD_CODE === item?.PRD_CODE)) {
      return Toast.show({text1: 'Item already present in cart', type: 'error'});
    }

    // check if the item has variants

    if (item?.VARCNT === '0' || !item?.VARCNT) {
      // if no variants found

      //check if user is a B2B user then check for MOQ
      const payload = {
        prd_code: item?.PRD_CODE,
        quantity:
          authType === '1' ? (item?.MOQ === '0' ? 1 : parseInt(item?.MOQ)) : 1,
        rate: item?.SALRATE,
      };
      return addToCartMutation(payload);
    } else {
      // if item has variants
      dispatch(resetShades());
      dispatch(setProductData({code: item?.PRD_CODE, price: item?.SALRATE}));
      navigation.navigate(SCREENS.selectShade, {
        minOrderQnty: parseInt(item?.MOQ || '1'),
      });
    }
  };

  const handleNotifyMe = () => {
    Toast.show({type: 'info', text1: 'This feature is under development'});
  };

  const handleHeartPress = () => {
    wishlistMutate({type: isFavourite ? 0 : 1, prdId: item?.PRD_CODE});
  };

  return (
    <Pressable
      style={[styles.parentConainer, additionalParentContainerStyles]}
      onPress={() =>
        navigation.navigate(SCREENS.productDetail, {
          title: item.PRD_NAME,
          prdId: item?.PRD_CODE,
        })
      }>
      <View style={styles.innerContainer}>
        <View style={styles.imgContainer}>
          <FastImage
            source={{uri: item?.IMAGE}}
            resizeMode="contain"
            style={styles.image}
          />
        </View>
        {!isGuestUser && (
          <TouchableOpacity
            style={styles.heartIconStyle}
            onPress={handleHeartPress}>
            {isFavourite ? (
              <Icon name="heart" color={COLORS.primary} size={25} />
            ) : (
              <Icon name="hearto" color={COLORS.primary} size={25} />
            )}
          </TouchableOpacity>
        )}
        <Text style={styles.titleText} numberOfLines={1}>
          {item?.PRD_NAME}
        </Text>
        <Text style={styles.subTitleText} numberOfLines={1}>
          {item?.SUBCATG} , {item?.CATEGORY}
        </Text>
        {/* <AirbnbRating
          count={5}
          defaultRating={item?.RATING}
          showRating={false}
          isDisabled={true}
          size={13}
          starImage={IMAGES.startIcon}
          style={{backgroundColor: 'red'}}
          ratingContainerStyle={{alignItems: 'flex-start'}}
        /> */}

        {Number(item?.CLBAL) > 0 ? (
          <Text style={styles.stockText}>In Stock</Text>
        ) : (
          <Text style={styles.outStockText}>Out Of Stock</Text>
        )}
        <View style={styles.priceCotaniner}>
          {parseInt(item?.MRP) > 0 ? (
            <Text style={styles.stricePrice}>₹{item?.MRP}</Text>
          ) : null}
          <Text style={styles.priceText}>₹{item?.SALRATE}</Text>
        </View>
        {isGuestUser ? null : Number(item?.CLBAL) <= 0 ? (
          <ContainedButton
            title={'Coming Soon'}
            additionalBtnStyles={{marginTop: 10, height: 35}}
            onPress={handleNotifyMe}
            loading={addToCartPending}
            disabled={true}
          />
        ) : (
          <ContainedButton
            title={
              item?.VARCNT === '0' || !item?.VARCNT
                ? 'Add To Cart'
                : 'More Colors'
            }
            additionalBtnStyles={{marginTop: 10, height: 35}}
            onPress={handleAddToCartPress}
            loading={addToCartPending}
          />
        )}
      </View>
    </Pressable>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  parentConainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
    zIndex: 1,
  },
  innerContainer: {
    width: '100%',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    gap: 1,
    borderColor: '#A7A7A733',
    marginVertical: 10,
    borderRadius: 10,
    padding: 10,
    elevation: 3,
    zIndex: 1,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.16,
    shadowRadius: 1.51,
    elevation: 2,
    // flex:1
  },
  heartIconStyle: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  imgContainer: {
    aspectRatio: 1,
    width: '100%',
    marginBottom: 5,
    backgroundColor: COLORS.dullBg,
    borderRadius: 10,
  },
  image: {
    borderRadius: 10,
    width: '100%',
    height: '100%',
    backgroundColor: '#FFF',
  },
  titleText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 14.5,
  },
  subTitleText: {
    color: COLORS.dullText,
    fontSize: 11,
  },
  stockText: {
    color: COLORS.dullText,
    fontSize: 11,
  },
  outStockText: {
    color: 'red',
    fontSize: 11,
  },
  priceCotaniner: {
    flexDirection: 'row',
    gap: 6,
  },
  priceText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 14,
  },
  stricePrice: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.dullText,
    fontSize: 14,
    textDecorationLine: 'line-through',
    textDecorationColor: COLORS.dullText,
  },
});
