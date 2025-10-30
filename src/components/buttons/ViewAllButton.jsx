import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';

const ViewAllButton = ({title, onPress}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={styles.btnContainer}>
      <Text style={styles.btnText}>{title}</Text>
    </TouchableOpacity>
  );
};

export default ViewAllButton;

const styles = StyleSheet.create({
  btnContainer: {
    borderWidth: 1,
    borderRadius: 50,
    borderColor: '#FF6C86',
    paddingVertical: 2,
    paddingHorizontal: 15,
  },
  btnText: {
    color: '#FF6C86',
    textAlign: 'center',
  },
});
