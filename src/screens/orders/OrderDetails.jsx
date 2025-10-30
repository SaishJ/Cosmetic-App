import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  Linking,
} from 'react-native';
import React, {useState, useEffect, useCallback} from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import PriceDetailsCard from '../../components/cards/PriceDetailsCard';
import ContainedButton from '../../components/buttons/ContainedButton';
import CheckoutCard from '../../components/cards/CheckoutCard';
import SuccessModal from '../../components/modals/SuccessModal';
import CustomLoader from '../../components/CustomLoader';
import apis from '../../axios/apis';
import {useQuery, useQueryClient} from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import {useSelector} from 'react-redux';
import FastImage from 'react-native-fast-image';
import {useNavigation} from '@react-navigation/native';
import SCREENS from '../../navigator/screens';

const cutomerPhotosArray = [
  'https://rakanonline.com/wp-content/uploads/2022/08/default-product-image.png',
  'https://rakanonline.com/wp-content/uploads/2022/08/default-product-image.png',
  'https://rakanonline.com/wp-content/uploads/2022/08/default-product-image.png',
];

const OrderDetails = ({route}) => {
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [trackingStatus, setTrackingStatus] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const {orderType, billNo} = route?.params;
  const {authType} = useSelector(state => state.auth);
  const [dateLabel, setDateLabel] = useState({});
  const [payStatus, setPayStatus] = useState('Pending');
  const [awbCode, setAwbCode] = useState(null);
  const queryClient = useQueryClient();
  const navigation = useNavigation();

  const [calculatedDetails, setCalculatedDetails] = useState({
    subTotal: 0,
    cartTotal: 0,
    discount: 0,
    percentage: 0,
    shipping: 0,
    tax: 0,
    cGst: 0,
    sGst: 0,
    totalNoOfProduct: 0,
  });
  const {
    data: orderDetails,
    isLoading: orderDetailsLoading,
    refetch,
    error,
  } = useQuery({
    queryKey: ['orderDetails', billNo],
    queryFn: () => {
      switch (orderType) {
        case 'Pending':
          return apis.getPendingOrderDetails(billNo);
        case 'Approved':
          return apis.getCompletedOrderDetails(billNo);
        case 'CANCELLED':
          return apis.getCancelledOrderDetails(billNo);
        case 'Cancelled':
          return apis.getCancelledOrderDetails(billNo);
        default:
          break;
      }
    },
  });

  const fetchPaymentStatus = async () => {
    try {
      const payDetails = await apis.checkStatus(billNo);
      const response = JSON.parse(payDetails?.data[0]?.message)?.message;
      console.log(response, 'from check status');
      switch (JSON.parse(response)?.data?.state) {
        case 'PENDING':
          Toast.show({
            type: 'info',
            text1:
              'Unable to fetch transaction state, please try again after some time',
            visibilityTime: 5000,
          });
          break;
        case 'COMPLETED':
          Toast.show({
            type: 'success',
            text1: 'Payment successfull',
            visibilityTime: 5000,
          });
          queryClient.invalidateQueries({queryKey: ['orders']});
          queryClient.invalidateQueries({queryKey: ['orderDetails', billNo]});
          queryClient.invalidateQueries({queryKey: ['cart']});
          break;
        case 'FAILED':
          console.log('payment failed');
          Toast.show({
            type: 'error',
            text1: 'Payment failed',
            visibilityTime: 5000,
          });
          queryClient.invalidateQueries({queryKey: ['orders']});
          queryClient.invalidateQueries({queryKey: ['orderDetails', billNo]});
          break;
        default:
          console.log('entered into default');
          break;
      }
    } catch (error) {
      console.log(error, 'error while checking payment');
    }
  };

  const modifyDate = useCallback(dateString => {
    if (!dateString) return;
    const [day, month, year] = dateString?.split(' ')[0]?.split('/');
    const date = new Date(`${year}-${month}-${day}`);

    // Format the date to the desired format
    const options = {day: 'numeric', month: 'short', year: 'numeric'};
    const formattedDate = date.toLocaleDateString('en-GB', options);

    return formattedDate;
  }, []);

  const customerReviewPhotos = ({item}) => {
    // console.log(item);
    return (
      <FastImage
        style={styles.customerImage}
        // source={{uri: item}}
        resizeMode="cover"
      />
      // <View></View>
    );
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetch();
    if (payStatus === 'Pending' && authType !== '1') {
      await fetchPaymentStatus();
    }
    await setRefreshing(false);
  };

  useEffect(() => {
    if (!orderDetails?.data) return;

    const tempSubTotal = orderDetails?.data?.reduce(
      (acc, curr) => {
        if (curr?.PRD_CODE === 'COUPANDISC') {
          return {
            ...acc,
            discount: acc?.discount + Math.abs(parseFloat(curr?.AMOUNT)),
          };
        } else if (curr?.PRD_CODE === 'SHIP') {
          if (curr?.AWB_CODE) {
            setAwbCode(curr?.AWB_CODE);
          }
          return {
            ...acc,
            shipping: acc?.shipping + parseFloat(curr?.AMOUNT),
          };
        } else {
          return {
            ...acc,
            subTotal:
              acc.subTotal +
              parseFloat(authType === '1' ? curr?.TXVAL : curr?.AMOUNT),
            totalNoOfProduct: acc.totalNoOfProduct + 1,
          };
        }
      },
      {subTotal: 0, discount: 0, shipping: 0, totalNoOfProduct: 0},
    );

    let dateLabels = orderDetails?.data[0]?.ORDSTATUSHIST?.split('\r\n');

    const result = dateLabels?.reduce((acc, entry) => {
      const [status, timestamp] = entry?.split(' - ');
      acc[status] = modifyDate(timestamp);
      return acc;
    }, {});

    setDateLabel(result);

    const tax = Math.round(
      authType === '1' ? parseFloat(orderDetails?.data[0]?.GSTAMT) || 0 : 0,
    );

    console.log(tempPayStatus);

    const cartTotal = tempSubTotal?.subTotal + tax + tempSubTotal?.shipping;
    // tempSubTotal?.discount +

    setCalculatedDetails({
      ...calculatedDetails,
      ...tempSubTotal,
      cartTotal,
      tax,
    });
    switch (orderDetails?.data[0]?.ORDERTRACK) {
      case '':
        setTrackingStatus(0);
        break;
      case 'Payment Pending':
        setTrackingStatus(1);
        break;
      case 'Approved':
        setTrackingStatus(2);
        break;
      case 'Sent for Packing':
        setTrackingStatus(3);
        break;
      case 'Partially Dispatched':
        setTrackingStatus(4);
        break;
      case 'Dispatched':
        setTrackingStatus(5);
        break;
      case 'Delivered':
        setTrackingStatus(6);
        break;
      case 'Undelivered':
        setTrackingStatus(7);
        break;
      default:
        setTrackingStatus(0);
        break;
    }

    let tempPayStatus;

    if (orderDetails?.data[0].PAYMODE == 'COD') {
      tempPayStatus = 'Cash On Delivery';
    } else {
      switch (orderDetails?.data[0].PAYSTATUS) {
        case '':
          tempPayStatus = 'Pending';
          break;
        case 'PAYMENT_PENDING':
          tempPayStatus = 'Pending';
          break;
        case 'PAYMENT_SUCCESS':
          tempPayStatus = 'Complete';
          break;
        case 'PAYMENT_ERROR':
          tempPayStatus = 'Failed';
          break;
        case 'UserCancel':
          tempPayStatus = 'Cancelled';
          break;
        default:
          tempPayStatus = 'Pending';
          break;
      }
    }
    setPayStatus(tempPayStatus);
    if (
      tempPayStatus === 'Pending' &&
      isInitialLoad &&
      route.params.shouldCheckPayment !== false &&
      authType !== '1'
    ) {
      setIsInitialLoad(false);
      fetchPaymentStatus();
    }
  }, [orderDetails]);

  if (orderDetailsLoading) {
    return <CustomLoader />;
  }

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          tintColor={COLORS.primary}
          titleColor={COLORS.primary}
          onRefresh={handleRefresh}
          colors={[COLORS.primary]}
        />
      }>
      <View style={styles.parentContainer}>
        <View style={styles.statusContainer}>
          <Text style={styles.statusTitle}>Order Id:</Text>
          <Text style={styles.statusSubTitle}>
            {orderDetails?.data[0]?.ORDERNO}
          </Text>
        </View>
        <View style={styles.addressContainer}>
          <View style={styles.changeBtnContainer}>
            <Text style={styles.delName}>
              {orderDetails?.data[0]?.DISP_NAME}
            </Text>
          </View>
          <Text style={styles.delAddText}>
            {`${orderDetails?.data[0]?.DISP_ADDR}, ${orderDetails?.data[0]?.DISP_AREA}, ${orderDetails?.data[0]?.DISP_CITY}, ${orderDetails?.data[0]?.DISP_STATE},  ${orderDetails?.data[0]?.DISP_COUNTRY}, Pincode - ${orderDetails?.data[0]?.DISP_PIN}`}
          </Text>
          <Text style={styles.delMobText}>
            Mobile : {orderDetails?.data[0]?.DISP_MOBNO}
          </Text>
        </View>
        <View style={styles.statusContainer}>
          <Text style={styles.statusTitle}>Order Status:</Text>
          <Text style={styles.statusSubTitle}>
            {orderDetails?.data[0]?.ORDSTATUS}
          </Text>
        </View>
        {awbCode ? (
          <View style={styles.awbContainer}>
            <View style={styles.statusContainer}>
              <Text style={styles.statusTitle}>AWB Code:</Text>
              <Text style={styles.statusSubTitle}>{awbCode}</Text>
            </View>
            <View style={styles.statusContainer}>
              <ContainedButton
                title={'Track Order'}
                onPress={() =>
                  navigation.navigate(SCREENS.trackOrder, {
                    url: `https://shiprocket.co/tracking/${awbCode}`,
                  })
                }
                additionalBtnStyles={{
                  paddingHorizontal: 18,
                  height: 36,
                }}
              />
            </View>
          </View>
        ) : null}
        {authType != '1' && (
          <View style={styles.statusContainer}>
            <Text style={styles.statusTitle}>Payment Status:</Text>
            <Text style={styles.statusSubTitle}>{payStatus}</Text>
          </View>
        )}
        <View style={styles.cardContainer}>
          <Text style={styles.cartHead}>Product Item</Text>
          {orderDetails?.data?.map(item => {
            if (item?.PRD_CODE === 'COUPANDISC' || item?.PRD_CODE === 'SHIP')
              return;
            return <CheckoutCard item={item} />;
          })}
          {/* <ContainedButton
            title={'Reorder'}
            additionalBtnStyles={{
              width: 130,
              alignSelf: 'center',
              marginVertical: 20,
            }}
          /> */}
        </View>

        <View>
          <Text style={styles.cartHead}>Tracking Status</Text>
          <View style={styles.timeLineContainer}>
            <View style={styles.timePrimaryContainer}>
              <View
                style={[
                  styles.lineContainer,
                  {
                    marginTop: 5,
                    backgroundColor:
                      trackingStatus > 0 ? COLORS.trackLine : '#FFFFFF',
                  },
                ]}>
                <View style={[styles.lineRound, {marginTop: 0}]} />
              </View>
              <View style={styles.textContainerPrimary}>
                <Text style={styles.timeLineTitle}>Order Placed</Text>
                <Text style={styles.timeLineSubTitle}>
                  {orderDetails?.data[0]?.ORDDATE}
                </Text>
              </View>
            </View>
            {trackingStatus >= 1 && dateLabel['Payment Pending'] && (
              <View style={styles.timePrimaryContainer}>
                <View style={[styles.lineContainer]}>
                  <View style={styles.lineRound} />
                </View>
                <View style={styles.textContainerPrimary}>
                  <Text style={styles.timeLineTitle}>Payment Pending</Text>
                  <Text style={styles.timeLineSubTitle}>
                    {dateLabel['Payment Pending']}
                  </Text>
                </View>
              </View>
            )}
            {trackingStatus >= 2 && (
              <View style={styles.timePrimaryContainer}>
                <View style={[styles.lineContainer]}>
                  <View style={styles.lineRound} />
                </View>
                <View style={styles.textContainerPrimary}>
                  <Text style={styles.timeLineTitle}>Order Confirmed</Text>
                  <Text style={styles.timeLineSubTitle}>
                    {dateLabel['Approved']}
                  </Text>
                </View>
              </View>
            )}
            {trackingStatus >= 3 && (
              <View style={styles.timePrimaryContainer}>
                <View style={[styles.lineContainer]}>
                  <View style={styles.lineRound} />
                </View>
                <View style={styles.textContainerPrimary}>
                  <Text style={styles.timeLineTitle}>Sent For Packing</Text>
                  <Text style={styles.timeLineSubTitle}>
                    {dateLabel['Sent for Packing']}
                  </Text>
                </View>
              </View>
            )}
            {trackingStatus >= 4 && (
              <View style={styles.timePrimaryContainer}>
                <View style={styles.lineContainer}>
                  <View style={styles.lineRound} />
                </View>
                <View style={styles.textContainerPrimary}>
                  <Text style={styles.timeLineTitle}>Partially Dispatched</Text>
                  <Text style={styles.timeLineSubTitle}>
                    {dateLabel['Partially Dispatched']}
                  </Text>
                </View>
              </View>
            )}
            {trackingStatus >= 5 && (
              <View style={styles.timePrimaryContainer}>
                <View style={styles.lineContainer}>
                  <View style={styles.lineRound} />
                </View>
                <View style={styles.textContainerPrimary}>
                  <Text style={styles.timeLineTitle}>Dispatched</Text>
                  <Text style={styles.timeLineSubTitle}>
                    {dateLabel['Dispatched']}
                  </Text>
                  <Text style={styles.transporterName}>
                    Transport Name: Shiprocket
                  </Text>

                  {/* note: lr images not visible for b2c */}
                  {authType !== '0' && (
                    <>
                      <Text style={styles.lrText}>LR Images</Text>
                      <FlatList
                        data={cutomerPhotosArray}
                        renderItem={customerReviewPhotos}
                        horizontal={true}
                        ItemSeparatorComponent={() => (
                          <View style={{width: 8}}></View>
                        )}
                        contentContainerStyle={styles.photoFlatlistStyle}
                      />
                    </>
                  )}
                </View>
              </View>
            )}
            {trackingStatus === 6 && (
              <View style={styles.timePrimaryContainer}>
                <View style={[styles.lineContainer]}>
                  <View style={styles.lineRound} />
                </View>
                <View style={styles.textContainerPrimary}>
                  <Text style={styles.timeLineTitle}>Delivered</Text>
                  <Text style={styles.timeLineSubTitle}>
                    {dateLabel['Delivered']}
                  </Text>
                </View>
              </View>
            )}
            {trackingStatus === 7 && (
              <View style={styles.timePrimaryContainer}>
                <View style={[styles.lineContainer, {height: 20}]}>
                  <View
                    style={[styles.lineRound, {backgroundColor: COLORS.error}]}
                  />
                </View>
                <View style={styles.textContainerPrimary}>
                  <Text style={[styles.timeLineTitle, {color: COLORS.error}]}>
                    Undelivered
                  </Text>
                  <Text style={styles.timeLineSubTitle}>
                    {dateLabel['Undelivered']}
                  </Text>
                </View>
              </View>
            )}
          </View>
        </View>

        <PriceDetailsCard
          cartTotal={calculatedDetails?.cartTotal}
          noOfItems={calculatedDetails.totalNoOfProduct}
          subTotal={calculatedDetails?.subTotal}
          discount={calculatedDetails?.discount}
          percentage={calculatedDetails?.percentage}
          shipping={calculatedDetails?.shipping}
          tax={calculatedDetails?.tax}
          cGst={calculatedDetails?.cGst}
          sGst={calculatedDetails?.sGst}
        />
        {/* <ContainedButton
          title={'Download Invoice'}
          onPress={handleCheckout}
          additionalBtnStyles={{
            marginVertical: 20,
          }}
        /> */}
        <SuccessModal
          isOpen={successModalOpen}
          handleClose={() => setSuccessModalOpen(false)}
          content={'Invoice Downloaded'}
          btnText={'Continue'}
          handlePress={() => setSuccessModalOpen(false)}
        />
      </View>
    </ScrollView>
  );
};

export default OrderDetails;

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
    paddingHorizontal: SIZES.paddingX,
    gap: 10,
    paddingBottom: 20,
    marginTop: 10,
  },
  cartCardContainer: {
    gap: 15,
  },
  addressContainer: {},
  deliverText: {
    fontFamily: FONTS.robotoMedium,
  },
  changeBtnContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  delName: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 16,
  },
  statusContainer: {
    flexDirection: 'row',
    gap: 5,
  },
  awbContainer: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusTitle: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 16,
  },
  statusSubTitle: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 16,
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
  },
  timeLineContainer: {
    marginVertical: 10,
  },
  timePrimaryContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  lineContainer: {
    backgroundColor: COLORS.trackLine,
    width: 3,
    alignItems: 'center',
  },
  lineRound: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.trackLine,
    marginTop: 15,
  },
  textContainerPrimary: {
    paddingBottom: 20,
  },
  timeLineTitle: {
    fontFamily: FONTS.robotoLight,
    fontSize: 15,
  },
  timeLineSubTitle: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.dullText,
    fontSize: 12,
  },
  transporterName: {
    fontFamily: FONTS.robotoLight,
    marginTop: 5,
    fontSize: 13,
  },
  lrText: {
    fontFamily: FONTS.robotoLight,
    marginVertical: 7,
    fontSize: 13,
  },
  customerImage: {
    width: 70,
    height: 70,
    backgroundColor: COLORS.dullBg,
    borderRadius: 7,
  },
});
