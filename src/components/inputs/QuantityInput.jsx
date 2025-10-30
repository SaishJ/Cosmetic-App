import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import EntropyIcon from 'react-native-vector-icons/Entypo';

const QuantityInput = ({quantity, handleQuantityChange, step = 1}) => {
  return (
    <View style={styles.quantityContainer}>
      <TouchableOpacity
        style={styles.quantityBtn}
        onPress={() => {
          handleQuantityChange(quantity - step);
        }}
        activeOpacity={SIZES.activeOpacity}>
        <EntropyIcon name="minus" size={23} />
      </TouchableOpacity>
      <Text style={styles.quantityText}>{quantity}</Text>
      <TouchableOpacity
        style={styles.quantityBtn}
        activeOpacity={SIZES.activeOpacity}
        onPress={() => {
          handleQuantityChange(quantity + step);
        }}>
        <EntropyIcon name="plus" size={23} />
      </TouchableOpacity>
    </View>
  );
};

export default QuantityInput;

const styles = StyleSheet.create({
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityText: {
    fontFamily: FONTS.robotoMedium,
    minWidth: 30,
    textAlign: 'center',
    fontSize: 15,
  },
  quantityBtn: {
    backgroundColor: COLORS.dullBg,
    borderRadius: 7,
    padding: 2,
  },
});
