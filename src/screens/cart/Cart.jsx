import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import StackHeader from '../../components/headers/StackHeader';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import CartCard from '../../components/cards/CartCard';
import PriceDetailsCard from '../../components/cards/PriceDetailsCard';
import ContainedButton from '../../components/buttons/ContainedButton';
import DeleteModal from '../../components/modals/DeleteModal';
import SCREENS from '../../navigator/screens';
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import apis from '../../axios/apis';
import CustomLoader from '../../components/CustomLoader';
import NoDataAvl from '../../components/NoDataAvl';
import useErrorHandler from '../../hooks/useErrorHandler';
import Toast from 'react-native-toast-message';
import IMAGES from '../../assets/images/images';

const Cart = ({navigation, route}) => {
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [clearOpen, setClearOpen] = useState(false);
  const [deleteProduct, setDeleteProduct] = useState({id: '', name: ''});
  const [calculatedDetails, setCalculatedDetails] = useState({
    subTotal: 0,
    cartTotal: 0,
    discount: 0,
  });
  const {handleError} = useErrorHandler();
  const queryClient = useQueryClient();

  const {data: cartData, isLoading: cartLoading} = useQuery({
    queryKey: ['cart'],
    queryFn: () => apis.getCart(),
  });

  const handleDelete = (itemId, itemName) => {
    setDeleteProduct({id: itemId, name: itemName});
    setDeleteOpen(true);
  };

  const handleCheckout = () => {
    navigation.navigate(SCREENS.checkout);
  };

  const handleRemoveSuccess = ([response]) => {
    setDeleteOpen(false);
    if (response?.result === 1) {
      queryClient.invalidateQueries({queryKey: ['cart']});
      return Toast.show({
        type: 'success',
        text1: 'Product deleted successfully',
      });
    }
    Toast.show({
      type: 'error',
      text1: response?.message,
    });
  };

  const {mutate: deleteMutate, isPending: deleteLoading} = useMutation({
    mutationKey: ['removeCart'],
    mutationFn: () => apis.removeFromCart(deleteProduct?.id),
    onSuccess: ({data}) => handleRemoveSuccess(data),
    onError: error => handleError(error),
  });

  const {mutate: clearCartMutate, isPending: clearCartPending} = useMutation({
    mutationKey: ['clearCart'],
    mutationFn: () => apis.clearCart(),
    onSuccess: ({data}) => {
      if (data[0].result === 1) {
        queryClient.invalidateQueries({queryKey: ['cart']});
        Toast.show({type: 'success', text1: 'Cart cleared successfully'});
      } else {
        Toast.show({type: 'error', text1: 'Something went wrong'});
      }
    },
    onError: error => handleError(error),
  });

  useEffect(() => {
    navigation.setOptions({
      header: () => (
        <StackHeader
          title={route.name}
          subTitle={`${
            cartData?.data[0]?.result !== 0 ? cartData?.data?.length || 0 : 0
          } ${cartData?.data?.length > 1 ? 'Products' : 'Product'}`}
          search
          wishlist
          navigation={navigation}
        />
      ),
    });

    const tempSubTotal = cartData?.data?.reduce(
      (acc, curr) => {
        return {
          subTotal:
            acc.subTotal + parseFloat(curr?.RATE) * parseFloat(curr?.QUANTITY),
          cartTotal:
            acc.subTotal + parseFloat(curr?.RATE) * parseFloat(curr?.QUANTITY),
        };
      },
      {subTotal: 0, cartTotal: 0},
    );

    setCalculatedDetails({...calculatedDetails, ...tempSubTotal});
  }, [cartData?.data]);

  if (cartLoading) {
    return <CustomLoader />;
  }

  if (cartData?.data[0]?.result === 0) {
    return <NoDataAvl label={'Your cart is empty'} />;
  }

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{flexGrow: 1}}
      contentContainerStyle={styles.parentContainer}>
      <TouchableOpacity
        style={styles.clearBtn}
        onPress={() => setClearOpen(true)}>
        <Image source={IMAGES.deleteSmallIcon} />
        <Text style={styles.clearText}>Clear Cart</Text>
      </TouchableOpacity>
      <View style={styles.cartCardContainer}>
        {cartData?.data?.map(item => (
          <CartCard key={item?.BILLNO} item={item} onDelete={handleDelete} />
        ))}
      </View>
      {/* <PriceDetailsCard
        cartTotal={calculatedDetails?.subTotal}
        noOfItems={cartData?.data?.length}
        subTotal={calculatedDetails?.subTotal}
        discount={calculatedDetails?.discount}
      /> */}
      <ContainedButton
        title={'Proceed For Checkout'}
        onPress={handleCheckout}
      />
      <DeleteModal
        isOpen={deleteOpen}
        handleClose={() => setDeleteOpen(false)}
        handleDelete={deleteMutate}
        content={`Are you sure you want to delete ${deleteProduct.name} from the cart?`}
      />
      <DeleteModal
        isOpen={clearOpen}
        handleClose={() => setClearOpen(false)}
        handleDelete={() => {
          setClearOpen(false);
          clearCartMutate();
        }}
        content={`Are you sure you want to delete all the products from the cart?`}
      />
    </ScrollView>
  );
};

export default Cart;

const styles = StyleSheet.create({
  parentContainer: {
    flexGrow: 1,
    paddingHorizontal: SIZES.paddingX,
    paddingVertical: SIZES.paddingY,
    gap: 15,
  },
  cartCardContainer: {
    gap: 15,
    flex: 1,
  },
  clearBtn: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.17,
    shadowRadius: 2.54,
    elevation: 3,
    height: 20,
    gap: 6,
    width: 120,
    height: 35,
    alignSelf: 'flex-end',
  },
  clearText: {
    color: COLORS.primary,
    fontFamily: FONTS.robotoLight,
  },
});
