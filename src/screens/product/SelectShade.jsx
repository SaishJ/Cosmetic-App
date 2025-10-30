import {View, Text, StyleSheet} from 'react-native';
import React, {useCallback} from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import SCREENS from '../../navigator/screens';
import AllShades from './AllShades';
import BestShade from './BestShade';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import ContainedButton from '../../components/buttons/ContainedButton';
import {useSelector, useDispatch} from 'react-redux';
import QuantityInput from '../../components/inputs/QuantityInput';
import {useMutation, useQueryClient} from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import useErrorHandler from '../../hooks/useErrorHandler';
import apis from '../../axios/apis';
import {changeShadeQuantity} from '../../redux/shadeSlice';

const Tab = createMaterialTopTabNavigator();

const SelectShade = ({route}) => {
  const {authType} = useSelector(state => state.auth);
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const {handleError} = useErrorHandler();
  const {minOrderQnty} = route.params;
  const {totalPrice, selectedShades, totalQuantity, productData} = useSelector(
    state => state.shades,
  );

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

  const handleSingleQuantityChange = useCallback(
    val => {
      if (!selectedShades.length) {
        return Toast.show({type: 'error', text1: 'Please select a shade'});
      }
      dispatch(changeShadeQuantity(val));
    },
    [selectedShades],
  );

  const {mutate: addToCartMutation, isPending: addToCartPending} = useMutation({
    mutationKey: ['addToCart'],
    mutationFn: payload => apis.addToCart(payload),
    onSuccess: ({data}) => handleAddToCartSuccess(data),
    onError: error => handleError(error),
  });

  const {mutate: addToCartMultiMutation, isPending: addToCartMultiPending} =
    useMutation({
      mutationKey: ['addToCartMulti'],
      mutationFn: payload => apis.addToCartMulti(payload),
      onSuccess: ({data}) => handleAddToCartSuccess(data),
      onError: error => handleError(error),
    });

  const handleAddToCartPress = () => {
    if (!selectedShades.length) {
      return Toast.show({type: 'error', text1: 'Please select a shade'});
    }
    if (authType === '1') {
      // if (minOrderQnty && totalQuantity % minOrderQnty !== 0) {
      //   return Toast.show({
      //     type: 'error',
      //     text1: `Product quantity should be in multiples of ${minOrderQnty}`,
      //   });
      // }
      addToCartMultiMutation(selectedShades);
    } else {
      const cartItems = queryClient.getQueryData(['cart'])?.data;
      if (
        cartItems?.some(_item => _item.PRD_CODE === selectedShades[0].prd_code)
      ) {
        return Toast.show({
          text1: 'Item already present in cart',
          type: 'error',
        });
      }
      addToCartMutation({
        prd_code: selectedShades[0].prd_code,
        quantity: totalQuantity,
        rate: productData?.price,
      });
    }
  };

  return (
    <View style={{flex: 1}}>
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: {
            backgroundColor: '#F2F4F9',
            marginHorizontal: SIZES.paddingX,
            borderRadius: 31,
            marginTop: 5,
            marginBottom: 10,
          },
          tabBarIndicatorStyle: {
            backgroundColor: COLORS.primary,
          },
          tabBarActiveTintColor: '#FFFFFF',
          tabBarInactiveTintColor: 'black',
          tabBarLabelStyle: {
            textTransform: 'none',
            fontFamily: FONTS.robotoLight,
          },
          tabBarIndicatorStyle: {
            height: '100%',
            backgroundColor: COLORS.primary,
            alignSelf: 'center',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 31,
          },
        }}>
        <Tab.Screen
          name={SCREENS.allShade}
          component={AllShades}
          initialParams={{minOrderQnty}}
        />
        <Tab.Screen
          name={SCREENS.bestShade}
          component={BestShade}
          initialParams={{minOrderQnty}}
        />
      </Tab.Navigator>
      <View style={styles.addToCartBtnContainer}>
        {authType === '1' ? (
          <Text style={styles.totalPrice}>Total ₹{totalPrice}</Text>
        ) : (
          <QuantityInput
            quantity={totalQuantity}
            handleQuantityChange={handleSingleQuantityChange}
          />
        )}
        <ContainedButton
          title="Add to cart"
          additionalBtnStyles={{width: '60%'}}
          onPress={handleAddToCartPress}
          loading={addToCartPending || addToCartMultiPending}
        />
      </View>
    </View>
  );
};

export default SelectShade;

const styles = StyleSheet.create({
  addToCartBtnContainer: {
    paddingHorizontal: SIZES.paddingX,
    paddingVertical: 20,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 15,
    },
    shadowOpacity: 0.24,
    shadowRadius: 16.41,
    elevation: 20,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalPrice: {
    flex: 1,
    fontFamily: FONTS.robotoLight,
    fontSize: 18,
  },
});
