import {View, Text, StyleSheet, Dimensions} from 'react-native';
import React from 'react';
import {ErrorToast as OriginalErrorToast} from 'react-native-toast-message';
import {COLORS, FONTS} from '../../theme/theme';
import Feather from 'react-native-vector-icons/Feather';

const dimensions = Dimensions.get('window');

const InfoToast = ({props}) => {
  return (
    <View style={styles.parentContainer}>
      <Feather name="alert-circle" size={20} color={'#F1C232'} />
      <Text style={styles.infoText}>{props.text1}</Text>
    </View>
  );
};

export default InfoToast;

const styles = StyleSheet.create({
  parentContainer: {
    backgroundColor: COLORS.infoBg,
    minHeight: 45,
    alignItems: 'center',
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    gap: 10,
    marginHorizontal:35
  },
  infoText: {
    fontFamily: FONTS.sourceSansMedium,
    fontSize: 15,
    width:'100%',
    textTransform: 'capitalize',
  },
});
