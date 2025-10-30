import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import {COLORS, FONTS} from '../../theme/theme';
import Icon from 'react-native-vector-icons/Feather';

const SearchInput = ({placeholder, additionalStyles, value, setValue,onEndEditing}) => {
  return (
    <View style={styles.parentContainer}  >
      <TextInput
        style={[styles.input, additionalStyles]}
        placeholder={placeholder}
        value={value}
        returnKeyType="search"
        returnKeyLabel="search"
        selectionColor={COLORS.primary}
        placeholderTextColor={COLORS.placeHolder}
        onChangeText={setValue}
        onEndEditing={onEndEditing}
      />
      {value?.length ? (
        <TouchableOpacity style={styles.searchIcon} onPress={()=>setValue('')} >
          <Icon name="x" color={COLORS.dullText} size={25} />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.searchIcon}  >
          <Icon name="search" color={COLORS.dullText} size={25} />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SearchInput;

const styles = StyleSheet.create({
  parentContainer: {
    backgroundColor: COLORS.dullBg,
    borderRadius: 8,
    paddingVertical: 0,
    paddingHorizontal: 20,
    fontFamily: FONTS.robotoLight,
    color: '#2D2C2C',
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  input: {
    fontFamily: FONTS.robotoLight,
    flex: 1,
  },
  searchIcon: {},
});
