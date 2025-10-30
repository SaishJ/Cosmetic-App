import React, {useCallback, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import ContainedButton from '../buttons/ContainedButton';
import {COLORS, FONTS} from '../../theme/theme';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useMutation, useQueryClient} from '@tanstack/react-query';
import {useDispatch, useSelector} from 'react-redux';
import useErrorHandler from '../../hooks/useErrorHandler';
import apis from '../../axios/apis';
import SCREENS from '../../navigator/screens';
import FastImage from 'react-native-fast-image';
import Icon from 'react-native-vector-icons/AntDesign';
import {AirbnbRating} from 'react-native-ratings';
import IMAGES from '../../assets/images/images';
import FadingText from '../text/FadingText';
import {resetShades, setProductData} from '../../redux/shadeSlice';
import Toast from 'react-native-toast-message';

const HomeProductCard = ({
  item,
  additionalParentContainerStyles,
  defaultFav,
  hasSpotlight,
}) => {
  const navigation = useNavigation();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const {handleError} = useErrorHandler();
  const [isFavourite, setIsFavourite] = useState();
  const {isGuestUser} = useSelector(state => state.auth);
  const {authType} = useSelector(state => state.auth);

  const {
    BESTSELL,
    BOX,
    BRAND,
    BRCM,
    CARTON,
    CATEGORY,
    CLBAL,
    COLOR,
    DISCPERC,
    FAVPRD,
    FINISHTYPE,
    GRID,
    GSTRT,
    HAIRTYPE,
    HEIGHTCM,
    HOWTOUSE,
    HSN_SC,
    IMAGE,
    IMAGE2,
    IMAGE3,
    IMGYESNO,
    IMGYESNO2,
    IMGYESNO3,
    ITEMFORM,
    LENCM,
    LINKCODE,
    MOQ,
    MOSTPOPULAR,
    MRP,
    NEWARRV,
    PRDCAPTION,
    PRDDESC,
    PRDFREQ,
    PRDPOWER,
    PRD_CODE,
    PRD_NAME,
    PRD_UNIT,
    RATING,
    SALRATE,
    SHAPE,
    SKINTYPE,
    SUBCATG,
    SUBCATGID,
    TITLE_HEAD,
    TITLE_DESC,
    VARCNT,
    VARIANT_IMAGE,
    VARIANT_IMGYESNO,
    VARML,
    VIDEOLINK,
  } = item;

  const badgeTitle = parseInt(BESTSELL)
    ? 'Best Seller'
    : parseInt(NEWARRV)
    ? 'New Arrival'
    : parseInt(MOSTPOPULAR)
    ? 'Most Popular'
    : null;

  const badgeColor = parseInt(BESTSELL)
    ? '#FF945E'
    : parseInt(NEWARRV)
    ? '#FC477D'
    : parseInt(MOSTPOPULAR)
    ? '#66033B'
    : null;

  const productCaption = PRDCAPTION.split(',');
  const discount = parseInt(DISCPERC);
  const ratings = parseInt(RATING);
  const shades = parseInt(VARCNT);
  const description = TITLE_DESC?.replace(/\n/g, ' ');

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

  const handleShades = () => {
    dispatch(resetShades());
    dispatch(setProductData({code: PRD_CODE, price: SALRATE}));
    navigation.navigate(SCREENS.selectShade, {
      minOrderQnty: parseInt(MOQ || '1'),
    });
  };

  const handleAddToCartPress = () => {
    // check if item is in stock
    if (Number(CLBAL) <= 0) {
      return Toast.show({type: 'error', text1: 'Product is not in stock'});
    }

    const cartItems = queryClient.getQueryData(['cart'])?.data;
    // check if item already present in cart
    if (cartItems?.some(_item => _item.PRD_CODE === PRD_CODE)) {
      return Toast.show({text1: 'Item already present in cart', type: 'error'});
    }

    // check if the item has variants

    if (VARCNT === '0' || !VARCNT) {
      // if no variants found

      //check if user is a B2B user then check for MOQ
      const payload = {
        prd_code: PRD_CODE,
        quantity: authType === '1' ? (MOQ === '0' ? 1 : parseInt(MOQ)) : 1,
        rate: SALRATE,
      };
      return addToCartMutation(payload);
    } else {
      // if item has variants
      dispatch(resetShades());
      dispatch(setProductData({code: PRD_CODE, price: SALRATE}));
      navigation.navigate(SCREENS.selectShade, {
        minOrderQnty: parseInt(MOQ || '1'),
      });
    }
  };

  const handleNotifyMe = () => {
    Toast.show({type: 'info', text1: 'This feature is under development'});
  };

  const handleHeartPress = () => {
    wishlistMutate({type: isFavourite ? 0 : 1, prdId: PRD_CODE});
  };

  return (
    <Pressable
      style={[styles.parentConainer, additionalParentContainerStyles]}
      onPress={() =>
        navigation.navigate(SCREENS.productDetail, {
          title: PRD_NAME,
          prdId: PRD_CODE,
        })
      }>
      <View style={styles.innerContainer}>
        <View style={styles.imgContainer}>
          <FastImage
            source={{uri: IMAGE}}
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
        {badgeTitle && (
          <View style={[styles.topBadge, {backgroundColor: badgeColor}]}>
            <Text style={styles.topBadgeTitle}>{badgeTitle}</Text>
          </View>
        )}
        <View style={styles.discountContainer}>
          {!!discount && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountTitle}>- {discount} %</Text>
            </View>
          )}
          {!!shades && (
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.shadeBadge}
              onPress={handleShades}>
              <Text style={styles.shadeTitle}>{shades} Shades</Text>
            </TouchableOpacity>
          )}
        </View>
        <View
          style={{
            backgroundColor: PRDCAPTION !== '' ? '#FFE3DD' : '#FFFFFF',
            borderRadius: 10,
            paddingVertical: 1,
            marginTop: 2,
            marginBottom: 4,
          }}>
          {PRDCAPTION !== '' && <FadingText array={productCaption} />}
        </View>
        <Text style={styles.titleText} numberOfLines={1}>
          {PRD_NAME}
        </Text>
        <Text style={styles.subTitleText} numberOfLines={1}>
          {SUBCATG} , {CATEGORY}
        </Text>
        <View style={styles.ratingContainer}>
          {ratings > 0 ? (
            <AirbnbRating
              count={5}
              defaultRating={RATING}
              showRating={false}
              isDisabled={true}
              size={12}
              starImage={IMAGES.startIcon}
              style={{backgroundColor: 'red'}}
            />
          ) : (
            <View style={{height: 12}}></View>
          )}
        </View>
        <View style={styles.priceCotaniner}>
          {parseInt(MRP) > 0 ? (
            <Text style={styles.stricePrice}>₹{MRP}</Text>
          ) : null}
          <Text style={styles.priceText}>₹{SALRATE}</Text>
        </View>
        {isGuestUser ? null : Number(CLBAL) <= 0 ? (
          <ContainedButton
            title={'Coming Soon'}
            additionalBtnStyles={{marginTop: 10, height: 40}}
            onPress={handleNotifyMe}
            loading={addToCartPending}
            disabled={true}
          />
        ) : (
          <ContainedButton
            title={VARCNT === '0' || !VARCNT ? 'Add to Cart' : 'More Colors'}
            additionalBtnStyles={{marginTop: 10, height: 40}}
            onPress={handleAddToCartPress}
            loading={addToCartPending}
          />
        )}
      </View>
      {hasSpotlight && (
        <View
          style={{
            width: '100%',
            backgroundColor: '#FFFFFF33',
            paddingVertical: 15,
            marginTop: -15,
            alignItems: 'center',
            borderBottomLeftRadius: 15,
            borderBottomRightRadius: 15,
            flex: 1,
          }}>
          <Text
            style={{
              color: '#FFEEE4',
              fontSize: 14,
              fontFamily: FONTS.robotoMedium,
            }}>
            {TITLE_HEAD}
          </Text>
          <Text
            style={{
              color: '#FFFFFF',
              paddingHorizontal: 6,
              fontFamily: FONTS.robotoLight,
              textAlign: 'center',
            }}>
            {description}
          </Text>
        </View>
      )}
    </Pressable>
  );
};

export default HomeProductCard;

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
    borderRadius: 12,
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
    flex: 1,
  },
  heartIconStyle: {
    position: 'absolute',
    top: 10,
    right: 10,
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
  topBadge: {
    position: 'absolute',
    top: 0,
    left: 0,
    paddingHorizontal: 9,
    paddingTop: 1,
    paddingBottom: 2,
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  topBadgeTitle: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: FONTS.robotoLight,
  },
  discountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 2,
    minHeight: 10,
    flex: 1,
  },
  discountBadge: {
    backgroundColor: '#482043',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 15,
  },
  discountTitle: {
    color: '#FFFFFF',
    fontSize: 12,
    textAlign: 'center',
    fontFamily: FONTS.robotoLight,
  },
  shadeBadge: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FF6C86',
    borderRadius: 15,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginLeft: 'auto',
  },
  shadeTitle: {
    color: '#FF6C86',
    fontSize: 12,
    fontFamily: FONTS.robotoLight,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginVertical: 2,
    flex: 1,
  },
});
