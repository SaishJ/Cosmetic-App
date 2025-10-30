import {View, Text, StyleSheet} from 'react-native';
import React, {useState} from 'react';
import DropDownPicker from 'react-native-dropdown-picker';
import {COLORS, FONTS} from '../../theme/theme';
import Icon from 'react-native-vector-icons/Ionicons';

const CustomDropdown = ({
  title,
  placeholder,
  name,
  formik,
  searchable,
  items,
  viewMode,
  loading,
  disabled,
}) => {
  const [open, setOpen] = useState(false);
  return (
    <View>
      {title && <Text style={styles.titleText}>{title}</Text>}
      <DropDownPicker
        open={open}
        value={formik.values[name]}
        searchable={searchable}
        listMode={viewMode || 'MODAL'}
        items={items}
        setOpen={setOpen}
        loading={loading}
        disabled={disabled}
        activityIndicatorColor={COLORS.primary}
        dropDownDirection="TOP"
        scrollViewProps={{keyboardShouldPersistTaps: 'handled'}}
        setValue={value => {
          formik.setFieldValue(name, value());
        }}
        // setItems={setItems}
        placeholder={placeholder}
        style={{
          borderWidth: 0,
          backgroundColor:disabled?'#BDBDBD':COLORS.dullBg,
          borderRadius: 8,
          paddingHorizontal:20
        }}
        dropDownContainerStyle={{
          borderWidth: 0,
          backgroundColor: '#eeefef',
          position: 'absolute',
          zIndex: 10000000000000000000,
        }}
        placeholderStyle={{
          color: COLORS.placeHolder,
          fontFamily: FONTS.robotoLight,
        }}
      />
      {formik?.errors[name] && formik?.touched[name] && (
        <View style={styles.errorStyle}>
          <Icon name="alert-circle-outline" color={'red'} size={13} />
          <Text style={styles.errorText}>{formik?.errors[name]}</Text>
        </View>
      )}
    </View>
  );
};

export default CustomDropdown;

const styles = StyleSheet.create({
  titleText: {
    color: COLORS.dullText,
    marginBottom: 5,
  },
  errorStyle: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
  },
  errorText: {
    color: COLORS.error,
    fontSize: 12,
  },
});
