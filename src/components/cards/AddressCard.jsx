import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import {COLORS, FONTS} from '../../theme/theme';
import ContainedButton from '../buttons/ContainedButton';

const AddressCard = ({item, isDeleteTable, onEdit, onDelete}) => {
  return (
    <View style={styles.parentContainer}>
      <Text style={styles.addName}>{item?.NAME}</Text>
      <Text
        style={
          styles.addAddress
        }>{`${item?.ADDR}, ${item?.AREA}, ${item?.CITY}, ${item?.STATE},  ${item?.COUNTRY}, Pincode - ${item?.PIN}`}</Text>
      <Text style={styles.addMob}>Mobile: {item.MOBNO}</Text>
      {isDeleteTable ? (
        <View style={styles.btnContainer}>
          <ContainedButton
            title={'Remove'}
            additionalBtnStyles={{flex: 1}}
            onPress={() => onDelete(item.SER_NO)}
          />
          <ContainedButton
            title={'Edit'}
            additionalBtnStyles={{flex: 1}}
            onPress={() => onEdit(item)}
          />
        </View>
      ) : (
        <ContainedButton
          title={'Edit'}
          additionalBtnStyles={{marginTop: 10}}
          onPress={() => onEdit(item)}
        />
      )}
    </View>
  );
};

export default AddressCard;

const styles = StyleSheet.create({
  parentContainer: {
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
    backgroundColor: '#FFFFFF',
    gap: 3,
  },
  addName: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 15,
    marginBottom: 3,
  },
  addAddress: {
    fontFamily: FONTS.robotoLight,
    fontSize: 13,
    color: COLORS.dullText,
  },
  addMob: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 13,
  },
  btnContainer: {
    marginTop: 10,
    flexDirection: 'row',
    gap: 20,
  },
});
