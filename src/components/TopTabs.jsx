import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React from 'react';
import {COLORS, FONTS} from '../theme/theme';

const TopTabs = ({
  titleOne,
  valueOne,
  titleTwo,
  valueTwo,
  titleThree,
  valueThree,
  handleChangeValue,
  currentValue,
}) => {
  const handleChange = value => {
    handleChangeValue(value);
  };
  return (
    <View style={styles.parentContainer}>
      <TouchableOpacity
        style={
          currentValue === valueOne
            ? styles.tabChildActive
            : styles.tabChildInActive
        }
        onPress={() => handleChange(valueOne)}>
        <Text
          style={
            currentValue === valueOne
              ? styles.tabTextActive
              : styles.tabTextInActive
          }>
          {titleOne}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={
          currentValue === valueTwo
            ? styles.tabChildActive
            : styles.tabChildInActive
        }
        onPress={() => handleChange(valueTwo)}>
        <Text
          style={
            currentValue === valueTwo
              ? styles.tabTextActive
              : styles.tabTextInActive
          }>
          {titleTwo}
        </Text>
      </TouchableOpacity>
      {titleThree && (
        <TouchableOpacity
          style={
            currentValue === valueThree
              ? styles.tabChildActive
              : styles.tabChildInActive
          }
          onPress={() => handleChange(valueThree)}>
          <Text
            style={
              currentValue === valueThree
                ? styles.tabTextActive
                : styles.tabTextInActive
            }>
            {titleThree}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default TopTabs;

const styles = StyleSheet.create({
  parentContainer: {
    backgroundColor: '#F2F4F9',
    height: 55,
    borderRadius: 100,
    padding: 5,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tabChildActive: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    borderRadius: 100,
    backgroundColor: COLORS.primary,
  },
  tabChildInActive: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    borderRadius: 100,
    backgroundColor: '#F2F4F9',
  },
  tabTextActive: {
    color: '#FFFFFF',
    fontFamily: FONTS.robotoLight,
  },
  tabTextInActive: {
    color: COLORS.primaryText,
    fontFamily: FONTS.robotoLight,
  },
});
