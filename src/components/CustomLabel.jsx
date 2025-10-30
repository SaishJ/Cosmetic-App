import {View, Text, StyleSheet} from 'react-native';
import React from 'react';

const CustomLabel = props => {
  return (
    <View style={styles.parentContianer}>
      <Text
        style={[styles.leftMarker, {left: props.oneMarkerLeftPosition - 15}]}>
        ₹{props.oneMarkerValue}
      </Text>
      <Text
        style={[styles.rightMarker, {left: props.twoMarkerLeftPosition - 15}]}>
        ₹{props.twoMarkerValue}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  parentContianer: {
    position: 'relative',
  },
  leftMarker: {
    position: 'absolute',
    top:-5
  },
  rightMarker: {
    position: 'absolute',
    top:-5
  },
});

export default CustomLabel;
