import {
  Image,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import React, {useState} from 'react';
import IMAGES from '../../assets/images/images';
import QuantityInput from '../inputs/QuantityInput';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import {useMutation, useQueryClient} from '@tanstack/react-query';
import apis from '../../axios/apis';
import useErrorHandler from '../../hooks/useErrorHandler';
import {useNavigation} from '@react-navigation/native';
import SCREENS from '../../navigator/screens';
import {useSelector} from 'react-redux';
import Toast from 'react-native-toast-message';
import FastImage from 'react-native-fast-image';

const CartCard = ({item, onDelete}) => {
  const [quantity, setQuantity] = useState(parseInt(item.QUANTITY));
  const [imgSource, setImgSource] = useState();
  const queryClient = useQueryClient();
  const navigation = useNavigation();
  const {handleError} = useErrorHandler();
  const {authType} = useSelector(state => state.auth);

  const {mutate: editMutation} = useMutation({
    mutationKey: ['editCart'],
    mutationFn: payload => apis.editCart(item?.BILLNO, payload),
    onError: error => handleError(error),
    onSuccess: ({data}) => queryClient.invalidateQueries({queryKey: ['cart']}),
  });

  const handleQuantityChange = newQuantity => {
    if (newQuantity > parseInt(item?.CLBAL)) {
      return Toast.show({type: 'error', text1: 'No More Quantity Available'});
    }

    if (newQuantity < 1) return;
    const payload = {
      prd_code: item?.PRD_CODE,
      quantity: newQuantity,
      rate: item?.RATE,
    };
    editMutation(payload);
    setQuantity(newQuantity);
  };

  return (
    <Pressable
      style={styles.parentContianer}
      onPress={() =>
        navigation.navigate(SCREENS.productDetail, {
          title: item.PRD_NAME,
          prdId: item?.PRD_CODE,
        })
      }>
      <FastImage
        source={{uri: item?.TIMG}}
        resizeMode="contain"
        style={styles.imageStyle}
      />
      <View style={styles.textContainer}>
        <Text style={styles.idText}>Product ID: {item.PRD_CODE}</Text>
        <Text numberOfLines={2} style={styles.titleText}>
          {item.PRD_NAME}
        </Text>
        <Text style={styles.priceText}>₹{item.RATE}</Text>
        <QuantityInput
          {...{
            quantity,
            handleQuantityChange,
            step:
              authType === '1'
                ? item?.MOQ === '0'
                  ? 1
                  : parseInt(item?.MOQ)
                : 1,
          }}
        />
      </View>
      <TouchableOpacity
        style={styles.deleteBtn}
        activeOpacity={SIZES.activeOpacity}
        onPress={() => onDelete(item?.BILLNO, item.PRD_NAME)}>
        {/* <FastImage source={IMAGES.deleteIcon} /> */}
        <Image source={IMAGES.deleteIcon} />
      </TouchableOpacity>
    </Pressable>
  );
};

export default CartCard;

const styles = StyleSheet.create({
  parentContianer: {
    backgroundColor: '#FFFFFF',

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.21,
    shadowRadius: 7.68,
    elevation: 10,
    padding: 15,
    borderRadius: 17,
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  imageStyle: {
    borderRadius: 17,
    width: '35%',
    aspectRatio: 1,
    alignSelf: 'center',
  },
  textContainer: {
    justifyContent: 'center',
    width: '50%',
  },
  idText: {fontFamily: FONTS.robotoLight, color: COLORS.dullText, fontSize: 12},
  titleText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 15,
  },
  priceText: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 13,
    marginVertical: 7,
  },
  deleteBtn: {
    // flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
