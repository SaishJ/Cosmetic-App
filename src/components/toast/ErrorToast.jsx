import {View, Text, StyleSheet, Dimensions} from 'react-native';
import React from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';

const dimensions = Dimensions.get('window');

const ErrorToast = ({props}) => {
  return (
    <View style={styles.parentContainer}>
      <MaterialIcon name="error-outline" size={20} color={'red'} />
      <Text style={styles.errorText}>{props.text1}</Text>
    </View>
  );
};

export default ErrorToast;

const styles = StyleSheet.create({
  parentContainer: {
    backgroundColor: COLORS.alertBg,
    minHeight: 45,
    alignItems: 'center',
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    gap: 10,
    marginHorizontal:35
  },
  errorText: {
    fontFamily: FONTS.sourceSansMedium,
    fontSize: 15,
    textTransform:'capitalize',
    width:'100%'
  },
});
