import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import {ActivityIndicator} from 'react-native-paper';
import {COLORS} from '../theme/theme';

const CustomLoader = () => {
  return (
    <View style={styles.parentContainer}>
      <ActivityIndicator color={COLORS.primary} size={40} />
    </View>
  );
};

export default CustomLoader;

const styles = StyleSheet.create({
  parentContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
