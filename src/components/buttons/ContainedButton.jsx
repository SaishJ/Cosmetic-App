import {
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import React from 'react';
import {FONTS, SIZES} from '../../theme/theme';
import { ActivityIndicator } from 'react-native-paper';


const ContainedButton = ({
  title,
  loading,
  additionalBtnStyles,
  additionalTextStyles,
  onPress,
  disabled
}) => {
  return (
    <TouchableOpacity
      activeOpacity={SIZES.activeOpacity}
      onPress={onPress}
      disabled={loading || disabled}
      style={[styles.buttonStyle, additionalBtnStyles]}>
      {loading ? (
        <ActivityIndicator size={25} color={'#FFFFFF'} />
      ) : (
        <Text style={[styles.textStyle, additionalTextStyles]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default ContainedButton;

const styles = StyleSheet.create({
  buttonStyle: {
    backgroundColor: '#FF6C86',
    height: 45,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#a9102b',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,
    elevation: 5,
  },
  textStyle: {
    color: '#FFFFFF',
    fontFamily: FONTS.robotoLight,
  },
});
