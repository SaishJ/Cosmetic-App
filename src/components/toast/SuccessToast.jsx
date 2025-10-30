import {View, Text, StyleSheet, Dimensions} from 'react-native';
import React from 'react';
import {ErrorToast as OriginalErrorToast} from 'react-native-toast-message';
import {COLORS, FONTS} from '../../theme/theme';
import AntDesign from 'react-native-vector-icons/AntDesign';

const dimensions = Dimensions.get('window');

const SuccessToast = ({props}) => {
  return (
    <View style={styles.parentContainer}>
      <AntDesign name="checkcircleo" size={20} color={'darkgreen'} />
      <Text style={styles.successText}>{props.text1}</Text>
    </View>
  );
};

export default SuccessToast;

const styles = StyleSheet.create({
  parentContainer: {
    backgroundColor: COLORS.successBg,
    minHeight: 45,
    alignItems: 'center',
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    gap: 10,
    marginHorizontal:35
  },
  successText: {
    fontFamily: FONTS.sourceSansMedium,
    fontSize: 15,
    textTransform:'capitalize',
    width:'100%'
  },
});
