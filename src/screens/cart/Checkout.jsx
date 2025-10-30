import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  Platform,
  Keyboard,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import PriceDetailsCard from '../../components/cards/PriceDetailsCard';
import IMAGES from '../../assets/images/images';
import ContainedButton from '../../components/buttons/ContainedButton';
import CheckoutCard from '../../components/cards/CheckoutCard';
import Modal from 'react-native-modal';
import Icons from 'react-native-vector-icons/MaterialIcons';
import SavedAddressCard from '../../components/cards/SavedAddressCard';
import {ActivityIndicator, RadioButton} from 'react-native-paper';
import SuccessModal from '../../components/modals/SuccessModal';
import SCREENS from '../../navigator/screens';
import DeleteModal from '../../components/modals/DeleteModal';
import {useSelector} from 'react-redux';
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import apis from '../../axios/apis';
import Toast from 'react-native-toast-message';
import useErrorHandler from '../../hooks/useErrorHandler';
import CustomLoader from '../../components/CustomLoader';
import {
  shippingChargesOnCOD,
  shippingChargesOnPG,
} from '../../constants/constans';

const Checkout = ({navigation}) => {
  const [addAddressOpen, setAddAddressOpen] = useState(false);
  const [coupanCode, setcoupanCode] = useState('');
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [isCOD, setIsCOD] = useState(false);
  const [deleteProduct, setDeleteProduct] = useState({id: '', name: ''});
  const {authType} = useSelector(state => state.auth);
  const queryClient = useQueryClient();
  const [cartData, setCartData] = useState(
    queryClient.getQueryData(['cart'])?.data,
  );
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [placedOrderId, setPlacedOrderId] = useState(0);
  const [calculatedDetails, setCalculatedDetails] = useState({
    subTotal: 0,
    cartTotal: 0,
    discount: 0,
    percentage: 0,
    shipping: 0,
    tax: 0,
    cGst: 0,
    sGst: 0,
  });
  const {handleError} = useErrorHandler();

  const {data: savedAddress, isLoading: addressLoading} = useQuery({
    queryKey: ['savedAddress'],
    queryFn: () => apis.getSavedAddress(),
  });

  const {data: cartSummart, isLoading: cartSummaryLoading} = useQuery({
    queryKey: ['cartSummary'],
    queryFn: () => apis.getCartSummary(),
  });

  const handleCheckoutSuccess = ([response]) => {
    if (response?.result === 1) {
      if (authType === '1' || isCOD) {
        queryClient.invalidateQueries({queryKey: ['orders']});
        setPlacedOrderId(response?.orderno);
        setSuccessModalOpen(true);
      } else {
        const pgUrl = JSON.parse(response?.message)?.instrumentResponse
          ?.redirectInfo?.url;
        const orderId = JSON.parse(response?.message)?.merchantTransactionId;
        navigation.replace(SCREENS.paymentScreen, {pgUrl, orderId});
      }
      return queryClient.invalidateQueries({queryKey: ['cart']});
    }
    Toast.show({
      type: 'error',
      text1: response?.message,
    });
  };

  const handleCheckCoupanSuccess = res => {
    const response = res[0];
    if (response?.RESULT === '1') {
      setCartData(res);
      let subTotal = 0;
      for (let i = 0; i < res.length; i++) {
        subTotal += parseInt(res[i]?.AMOUNT);
      }
      const cartTotal =
        subTotal + calculatedDetails.tax + calculatedDetails.shipping;
      setCalculatedDetails({
        ...calculatedDetails,
        subTotal,
        cartTotal,
        discount: response?.TOTDISC || 0,
        percentage: response?.TOTDISCPER || 0,
      });
      Toast.show({
        type: 'success',
        text1: 'Coupan Applied Successfully',
      });
    } else {
      Toast.show({type: 'error', text1: response?.MESSAGE});
      setcoupanCode('');
    }
  };

  const {mutate: checkoutMutate, isPending: checkoutPending} = useMutation({
    mutationKey: ['checkout'],
    mutationFn: payload => apis.checkout(payload),
    onSuccess: ({data}) => handleCheckoutSuccess(data),
    onError: error => handleError(error),
  });

  const {mutate: deleteMutate, isPending: deletePending} = useMutation({
    mutationKey: ['deleteAddress'],
    mutationFn: () => apis.deleteAddress(deleteProduct.id),
    onSuccess: ({data}) => {
      if (data[0]?.result == 1) {
        setDeleteOpen(false);
        queryClient.invalidateQueries({queryKey: ['savedAddress']});
        Toast.show({type: 'success', text1: 'Address Deleted Successfully'});
      }
    },
    onError: error => handleError(error),
  });

  const {mutate: checkCoupanCodeMutate, isPending: coupanCodePending} =
    useMutation({
      mutationKey: ['checkCoupan'],
      mutationFn: () => apis.checkCouponNew(coupanCode),
      onSuccess: ({data}) => {
        handleCheckCoupanSuccess(data);
      },
      onError: error => handleError(error),
    });

  const handleDelete = (id, name) => {
    try {
      setDeleteProduct({id, name});
      setDeleteOpen(true);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = _address => {
    setAddAddressOpen(false);
    navigation.navigate(SCREENS.editAddress, {
      oldAddress: selectedAddress,
    });
  };

  const handleCheckout = () => {
    if (savedAddress?.data[0]?.result === 0) {
      return Toast.show({
        type: 'error',
        text1: 'Please add a delivery address before continuing',
      });
    }
    if (coupanCode?.trim()?.length && calculatedDetails?.discount == 0) {
      return Toast.show({
        type: 'info',
        text1: 'You have added a coupan code but forgot to apply it',
      });
    }
    const payload = {
      delid: selectedAddress?.SER_NO,
      coupandisc: calculatedDetails.percentage,
      coupanamt: calculatedDetails.discount,
      shipamt: calculatedDetails.shipping,
      shipid: 0,
      cod: isCOD ? 1 : 0,
      ordplatform: Platform.OS == 'android' ? 'Android' : 'Ios',
    };
    checkoutMutate(payload);
  };

  const handleApplyCoupan = () => {
    if (!coupanCode?.trim().length) return;
    if (calculatedDetails.discount > 0) {
      setcoupanCode('');
      apis.getCart().then(res => {
        setCartData(res.data);
        let subTotal = 0;
        for (let i = 0; i < res.data.length; i++) {
          subTotal +=
            parseInt(res.data[i]?.RATE) * parseInt(res.data[i]?.QUANTITY);
        }
        const cartTotal =
          subTotal +
          calculatedDetails.tax +
          (isCOD ? shippingChargesOnCOD : shippingChargesOnPG);
        setCalculatedDetails(prev => ({
          ...prev,
          discount: 0,
          percentage: 0,
          subTotal,
          cartTotal: cartTotal,
        }));
      });
      return;
    }
    checkCoupanCodeMutate();
  };

  const handleCOD = type => {
    setIsCOD(type);

    const cartTotal =
      calculatedDetails.subTotal +
      calculatedDetails.tax +
      (type ? shippingChargesOnCOD : shippingChargesOnPG) -
      calculatedDetails.discount;

    return setCalculatedDetails(prev => ({
      ...prev,
      cartTotal: cartTotal,
      shipping: type ? shippingChargesOnCOD : shippingChargesOnPG,
    }));
  };

  useEffect(() => {
    if (savedAddress?.data) {
      setSelectedAddress(savedAddress?.data[savedAddress?.data?.length - 1]);
    }
  }, [savedAddress]);

  useEffect(() => {
    const subTotal = parseFloat(
      authType === '1'
        ? cartSummart?.data[0]?.TXVAL || 0
        : cartSummart?.data[0]?.AMOUNT || 0,
    );
    const shipping =
      authType === '1' ? 0 : isCOD ? shippingChargesOnCOD : shippingChargesOnPG;
    const tax = parseFloat(
      authType === '1' ? cartSummart?.data[0]?.GSTAMT || 0 : 0,
    );

    const cartTotal = subTotal + tax + shipping;

    setCalculatedDetails({
      ...calculatedDetails,
      subTotal: subTotal,
      cartTotal: cartTotal,
      tax: tax,
      shipping,
    });
  }, [cartSummart]);

  if (addressLoading || cartSummaryLoading) {
    return <CustomLoader />;
  }

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{flexGrow: 1}}
      contentContainerStyle={styles.parentContainer}
      keyboardShouldPersistTaps={'handled'}>
      <View style={styles.addressContainer}>
        <Text style={styles.deliverText}>Deliver To</Text>
        {savedAddress?.data[0].result !== 0 ? (
          <View>
            <View style={styles.changeBtnContainer}>
              <Text style={styles.delName}>{selectedAddress?.NAME}</Text>
              <TouchableOpacity
                style={styles.changeBtn}
                activeOpacity={SIZES.activeOpacity}
                onPress={() => setAddAddressOpen(true)}>
                <Text style={styles.changeText}>Change</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.delAddText}>
              {`${selectedAddress?.ADDR}, ${selectedAddress?.AREA}, ${selectedAddress?.CITY}, ${selectedAddress?.STATE},  ${selectedAddress?.COUNTRY}, Pincode - ${selectedAddress?.PIN}`}
            </Text>
            <Text style={styles.delMobText}>
              Mobile : {selectedAddress?.MOBNO}
            </Text>
          </View>
        ) : (
          <ContainedButton
            title={'Add Delivery Address'}
            additionalBtnStyles={{borderRadius: 10, width: 200, marginTop: 10}}
            onPress={() => navigation.navigate(SCREENS.addNewAddress)}
          />
        )}
      </View>
      <View style={styles.cardContainer}>
        <Text style={styles.cartHead}>Product Item</Text>
        {cartData?.map(item => (
          <CheckoutCard item={item} key={item?.BILLNO} />
        ))}
      </View>
      {authType !== '1' && (
        <View style={styles.offerCodeContainer}>
          <Text style={styles.offerTitle}>Have a Coupon Code?</Text>
          <View style={styles.applyOfferContainer}>
            <Image source={IMAGES.priceTagIcon} />
            <TextInput
              style={[styles.codeInput]}
              placeholder={'Enter Coupon Code'}
              returnKeyType="search"
              value={coupanCode}
              returnKeyLabel="search"
              selectionColor={COLORS.primary}
              placeholderTextColor={COLORS.placeHolder}
              editable={!calculatedDetails?.discount > 0}
              onChangeText={val => {
                if (calculatedDetails?.discount > 0) return;
                setcoupanCode(val);
              }}
            />
            <TouchableOpacity
              style={styles.applyBtn}
              activeOpacity={SIZES.activeOpacity}
              disabled={coupanCodePending}
              onPress={handleApplyCoupan}>
              {coupanCodePending ? (
                <ActivityIndicator size={20} color="white" />
              ) : (
                <Text style={styles.applyText}>
                  {calculatedDetails?.discount > 0 ? 'Clear' : 'Apply'}
                </Text>
              )}
            </TouchableOpacity>
          </View>
          {/* <Text style={styles.remainingTimeText}>
          Hurry! Offer ends in 01:19:12
        </Text> */}
        </View>
      )}
      <PriceDetailsCard
        cartTotal={calculatedDetails?.cartTotal}
        noOfItems={cartData?.length}
        subTotal={calculatedDetails?.subTotal}
        discount={calculatedDetails?.discount}
        percentage={calculatedDetails?.percentage}
        shipping={calculatedDetails?.shipping}
        tax={calculatedDetails?.tax}
        cGst={calculatedDetails?.cGst}
        sGst={calculatedDetails?.sGst}
      />
      {authType === '1' ? (
        <ContainedButton
          title={'Confirm Order'}
          onPress={handleCheckout}
          loading={checkoutPending}
        />
      ) : (
        <View style={styles.paymentContainer}>
          <Text style={styles.paymentText}>Payment Method</Text>
          <View style={styles.paymentCard}>
            <View style={styles.payCardLeft}>
              <RadioButton.Android
                status={isCOD ? 'unchecked' : 'checked'}
                onPress={() => handleCOD(false)}
                disabled={checkoutPending}
              />
            </View>
            <View style={styles.payCardRight}>
              <Text style={styles.paytmTitle}>PhonePe Payment Gateway</Text>
              <Image
                source={IMAGES.phonePeLogo}
                style={{width: 160, height: 36}}
              />
              <Text style={styles.paytmSubTitle}>
                Credit/Debit Cards, UPI, Wallet, Postpaid, Netbanking
              </Text>
            </View>
          </View>
          {/* userType == "2" -> professional : remove cod for professional users */}
          {authType !== '2' && (
            <View style={styles.paymentCard}>
              <View style={styles.payCardLeft}>
                <RadioButton.Android
                  status={isCOD ? 'checked' : 'unchecked'}
                  onPress={() => handleCOD(true)}
                  disabled={checkoutPending}
                />
              </View>
              <View style={styles.payCardRight}>
                <Text style={styles.paytmTitle}>Cash On Delivery</Text>
              </View>
            </View>
          )}
          <ContainedButton
            title={'Proceed To Pay'}
            additionalBtnStyles={{marginTop: 15}}
            onPress={handleCheckout}
            loading={checkoutPending}
          />
        </View>
      )}
      <SuccessModal
        isOpen={successModalOpen}
        handleClose={() => setSuccessModalOpen(false)}
        content={'Order Placed successfully'}
        btnText={'Go to Order Details'}
        handlePress={() => {
          queryClient.invalidateQueries({queryKey: ['cart']});
          navigation.replace(SCREENS.orderDetails, {
            orderType: 'Pending',
            billNo: placedOrderId,
          });
        }}
      />

      {/* change address modal */}
      <Modal
        isVisible={addAddressOpen}
        style={{margin: 0, justifyContent: 'flex-end'}}
        // animationInTiming={500}
        // animationOutTiming={500}
        statusBarTranslucent={true}
        hideModalContentWhileAnimating={true}
        useNativeDriver={true}
        onBackdropPress={() => {
          setAddAddressOpen(false);
        }}
        onBackButtonPress={() => setSortVisible(false)}>
        <View style={styles.addAddressContainer}>
          <View style={styles.addAddressHead}>
            <Text style={styles.addAddressText}> Select Delivery Address</Text>
            <TouchableOpacity
              style={styles}
              onPress={() => setAddAddressOpen(false)}>
              <Icons name="clear" size={30} />
            </TouchableOpacity>
          </View>
          <View style={styles.saveAddressContainer}>
            <Text style={styles.saveAddressText}>SAVED ADDRESS</Text>
            <View style={styles.addressCardContainer}>
              <RadioButton.Group
                onValueChange={newValue => {
                  let newAdd = savedAddress?.data?.find(
                    _add => _add.SER_NO === newValue,
                  );
                  setSelectedAddress(newAdd);
                }}
                value={selectedAddress?.SER_NO}>
                {savedAddress?.data?.reverse().map(item => (
                  <SavedAddressCard
                    item={item}
                    selectedAddress={selectedAddress}
                    setSelectedAddress={setSelectedAddress}
                    onDelete={handleDelete}
                    onEdit={handleEdit}
                    isDeletable={true}
                    // isDeletable={savedAddress?.data?.length > 1}
                  />
                ))}
              </RadioButton.Group>
            </View>
            <ContainedButton
              title={'Add New Address'}
              onPress={() => {
                setAddAddressOpen(false)
                navigation.navigate(SCREENS.addNewAddress)}}
            />
          </View>
        </View>
        <DeleteModal
          isOpen={deleteOpen}
          handleClose={() => setDeleteOpen(false)}
          content={`Are you sure you want to Delete ${deleteProduct.name}'s address from the cart?`}
          handleDelete={deleteMutate}
        />
      </Modal>
    </ScrollView>
  );
};

export default Checkout;

const styles = StyleSheet.create({
  parentContainer: {
    flexGrow: 1,
    paddingHorizontal: SIZES.paddingX,
    paddingVertical: SIZES.paddingY,
    gap: 20,
  },
  cartCardContainer: {
    gap: 15,
  },
  addressContainer: {},
  deliverText: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 15,
  },
  changeBtnContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  delName: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 16,
  },
  changeBtn: {
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,
    elevation: 5,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderRadius: 5,
  },
  changeText: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.primary,
    fontSize: 13,
  },
  delAddText: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.dullText,
    width: '70%',
  },
  delMobText: {
    fontFamily: FONTS.robotoMedium,
    marginTop: 5,
  },
  cardContainer: {
    marginTop: 10,
  },
  cartHead: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 15,
    marginBottom: 10,
  },
  offerCodeContainer: {
    gap: 10,
  },
  offerTitle: {
    fontFamily: FONTS.robotoLight,
  },
  applyOfferContainer: {
    backgroundColor: '#F2F4F9',
    borderRadius: 5,
    paddingHorizontal: 7,
    paddingVertical: 3,
    paddingLeft: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  applyBtn: {
    backgroundColor: COLORS.primary,
    // paddingHorizontal: 20,
    // paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 75,
    height: 38,
  },
  applyText: {
    color: '#FFFFFF',
    fontFamily: FONTS.robotoLight,
  },
  codeInput: {
    fontFamily: FONTS.robotoLight,
    flex: 1,
  },
  remainingTimeText: {
    color: COLORS.primary,
    fontFamily: FONTS.robotoLight,
    fontSize: 13,
  },
  paymentContainer: {
    gap: 15,
  },
  paymentText: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 15,
  },
  addAddressContainer: {
    backgroundColor: '#F2F4F9',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  },
  addAddressHead: {
    paddingHorizontal: SIZES.paddingX,
    paddingVertical: 15,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  addAddressText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 16,
  },
  saveAddressContainer: {
    padding: SIZES.paddingX,
    gap: 20,
  },
  saveAddressText: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.dullText,
  },
  addressCardContainer: {
    gap: 15,
  },
  paymentCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.21,
    shadowRadius: 7.68,
    elevation: 10,
    padding: 10,
    flexDirection: 'row',
    // alignItems: 'center',
  },
  payCardRight: {
    gap: 10,
  },
  paytmTitle: {
    fontFamily: FONTS.robotoLight,
    fontSize: 16,
    marginTop: 6,
  },
  paytmSubTitle: {
    color: COLORS.dullText,
    fontSize: 13,
    width: '90%',
  },
});
