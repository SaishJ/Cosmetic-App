import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import Divider from '../Divider';
import {COLORS, FONTS} from '../../theme/theme';
import {useSelector} from 'react-redux';

const PriceDetailsCard = ({
  subTotal,
  cartTotal,
  noOfItems,
  discount,
  percentage,
  tax,
  cGst,
  sGst,
  shipping,
}) => {
  const {authType} = useSelector(state => state.auth);

  return (
    <View style={styles.parentContainer}>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>SubTotal: </Text>
        <Text style={styles.titleText}>₹{subTotal}</Text>
      </View>
      <Divider />
      {authType === '1' && (
        <View style={styles.subContainer}>
          <View>
            <Text style={styles.titleText}>Tax</Text>
            {/* <Text style={[styles.subTitleText, {marginTop: 5}]}>CGST:</Text>
          <Text style={styles.subTitleText}>SGST:</Text> */}
          </View>
          <View>
            <Text style={styles.titleText}>₹{tax}</Text>
            {/* <Text
            style={[styles.subTitleText, {textAlign: 'right', marginTop: 5}]}>
            ₹{cGst}
          </Text>
          <Text style={[styles.subTitleText, {textAlign: 'right'}]}>₹{sGst}</Text> */}
          </View>
        </View>
      )}
      {authType === '1' && <Divider />}
      {authType !== '1' && (
        <View style={styles.subContainer}>
          <Text style={styles.titleText}>Discount: </Text>
          <Text style={styles.titleText}>
            {percentage && percentage != 0
              ? `${percentage}%(₹${discount})`
              : `₹${discount}`}
          </Text>
        </View>
      )}
      {authType !== '1' && <Divider />}
      {authType !== '1' && (
        <View style={styles.subContainer}>
          <Text style={styles.titleText}>Shipping: </Text>
          <Text style={styles.titleText}>₹{shipping}</Text>
        </View>
      )}
      {authType !== '1' && <Divider />}
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>Cart Total: </Text>
        <View style={{flexDirection: 'row'}}>
          <Text style={[styles.titleText, {color: COLORS.dullText}]}>
            ({noOfItems} Items)
          </Text>
          <Text style={[styles.titleText, {marginLeft: 10}]}>₹{cartTotal}</Text>
        </View>
      </View>
    </View>
  );
};

export default PriceDetailsCard;

const styles = StyleSheet.create({
  parentContainer: {
    borderRadius: 20,
    borderColor: '#EEEEEE',
    borderWidth: 1,
    padding: 15,
    backgroundColor: '#FFFFFF',
    gap: 10,
  },
  subContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  titleText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 17,
    color: 'black',
  },
  subTitleText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 12,
    color: COLORS.dullText,
  },
});
