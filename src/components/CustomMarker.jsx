import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import { COLORS } from '../theme/theme';

const CustomMarker = () => {
  return (
    <View style={styles.parentContainer}>
      <View style={styles.childContainer}></View>
    </View>
  );
};

const styles = StyleSheet.create({
  parentContainer: {
    width: 15,
    height: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:COLORS.primary,
    borderRadius:50
  },
  childContainer: {
    width: 7,
    height: 7,
    backgroundColor:'#FFFFFF',
    borderRadius:50

  },
});

export default CustomMarker;
