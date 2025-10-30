import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import {RadioButton} from 'react-native-paper';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import IMAGES from '../../assets/images/images';

const SavedAddressCard = ({
  item,
  selectedAddress,
  onDelete,
  onEdit,
  isDeletable
}) => {
  return (
    <View style={styles.parentContainer}>
      <View style={styles.addressContainer}>
        <View>
          <RadioButton.Android
            value={item?.SER_NO}
          />
        </View>
        <View style={styles.addressTextContainer}>
          <Text style={styles.delName}>{item?.NAME}</Text>
          <Text
            style={styles.delAddress}
            numberOfLines={selectedAddress?.SER_NO === item?.SER_NO ? 4 : 2}>
            {`${item?.ADDR}, ${item?.AREA}, ${item?.CITY}, ${item?.STATE},  ${item?.COUNTRY}, Pincode - ${item?.PIN}`}
          </Text>
          {selectedAddress?.SER_NO === item?.id && (
            <Text style={styles.delMob}>Mobile : {item?.MOBNO}</Text>
          )}
        </View>
      </View>
      {selectedAddress?.SER_NO === item?.SER_NO && (
        <View style={styles.btnContainer}>
          <TouchableOpacity
            style={styles.editBtn}
            activeOpacity={SIZES.activeOpacity}
            onPress={() => onEdit()}>
            <Text style={styles.editText}>EDIT</Text>
          </TouchableOpacity>

         {isDeletable && <TouchableOpacity
            style={styles.deleteBtn}
            activeOpacity={SIZES.activeOpacity}
            onPress={() => onDelete(item.SER_NO, item.NAME)}>
            <Image source={IMAGES.deleteSmallIcon} />
          </TouchableOpacity>}
        </View>
      )}
    </View>
  );
};

export default SavedAddressCard;

const styles = StyleSheet.create({
  parentContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 5,
    paddingVertical: 15,
    borderRadius: 10,
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 15,
  },
  addressContainer: {
    flexDirection: 'row',
    width: '55%',
  },
  addressTextContainer: {
    flex: 1,
    gap: 5,
  },
  btnContainer: {
    flexDirection: 'row',
    gap: 10,
    flex: 1,
    justifyContent: 'flex-end',
    paddingRight: 5,
  },
  editBtn: {
    alignSelf: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.21,
    shadowRadius: 7.68,
    elevation: 10,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  editText: {
    fontFamily: FONTS.robotoMedium,
    color: COLORS.primary,
    fontSize: 10,
  },
  deleteBtn: {
    alignSelf: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.21,
    shadowRadius: 7.68,
    elevation: 10,
  },
  delName: {
    fontFamily: FONTS.robotoMedium,
  },
  delAddress: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.dullText,
  },
  delMob: {
    fontFamily: FONTS.robotoMedium,
  },
});
