import {View, Text, StyleSheet, Pressable} from 'react-native';
import React, {useState, useEffect} from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import Icons from 'react-native-vector-icons/Octicons';
import {useNavigation} from '@react-navigation/native';
import SCREENS from '../../navigator/screens';
import {useSelector} from 'react-redux';

const OrderCard = ({data}) => {
  const navigation = useNavigation();
  const {authType} = useSelector(state => state.auth);
  const [payStatus, setPayStatus] = useState('Pending');

  const handleCardPress = () => {
    navigation.navigate(SCREENS.orderDetails, {
      orderType: data?.ORDSTATUS,
      billNo: data?.VCHKEY,
    });
  };

  useEffect(() => {
    if (data?.PAYMODE == 'COD') {
      return setPayStatus('Cash On Delivery');
    }
    switch (data.PAYSTATUS) {
      case 'PAYMENT_PENDING':
        setPayStatus('Check Status');
        break;
      case '':
        setPayStatus('Check Status');
        break;
      case 'PAYMENT_SUCCESS':
        setPayStatus('Complete');
        break;
      case 'PAYMENT_ERROR':
        setPayStatus('Failed');
        break;
      case 'UserCancel':
        setPayStatus('Cancelled');
        break;
      default:
        break;
    }
  }, [data]);
  return (
    <Pressable style={styles.parentContainer} onPress={handleCardPress}>
      <View style={styles.textContainer}>
        <Text style={styles.idText}>Order Id:{data?.ORDERNO}</Text>
        <Text style={styles.dateText}>Order Date : {data?.ORDDATE}</Text>
        <Text style={styles.statusText}>Order Status: {data?.ORDSTATUS} </Text>
        {authType !== '1' && (
          <Text style={styles.statusText}>Payment Status: {payStatus} </Text>
        )}
      </View>
      <View style={styles.btnContainer}>
        <Icons name="arrow-right" size={25} />
      </View>
    </Pressable>
  );
};

export default OrderCard;

const styles = StyleSheet.create({
  parentContainer: {
    backgroundColor: '#F2F4F9',
    borderRadius: 10,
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
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    gap: 7,
  },
  idText: {
    fontFamily: FONTS.robotoMedium,
  },
  dateText: {
    fontFamily: FONTS.robotoLight,
  },
  statusText: {
    fontFamily: FONTS.robotoLight,
  },
  btnContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 13,
    paddingVertical: 5,
    borderRadius: 10,
  },
});
