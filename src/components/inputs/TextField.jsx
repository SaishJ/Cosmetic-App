import {View, TextInput, StyleSheet, Text, Platform} from 'react-native';
import React, {useEffect} from 'react';
import {COLORS, FONTS} from '../../theme/theme';
import Icon from 'react-native-vector-icons/Ionicons';

const OS = Platform.OS;

const TextField = ({
  title,
  name,
  formik,
  label,
  placeholder,
  additionalStyles,
  disabled,
  ...props
}) => {
  return (
    <View>
      {title && <Text style={styles.titleText}>{title}</Text>}
      <TextInput
        style={[
          styles.input,
          {backgroundColor: disabled ? '#BDBDBD' : COLORS.dullBg},
          additionalStyles,
        ]}
        placeholder={placeholder}
        value={formik?.values[name]}
        onChangeText={formik?.handleChange(name)}
        selectionColor={COLORS.primary}
        placeholderTextColor={COLORS.placeHolder}
        onBlur={formik?.handleBlur(name)}
        editable={!disabled}
        selectTextOnFocus={!disabled}
        {...props}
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

export default TextField;

const styles = StyleSheet.create({
  input: {
    backgroundColor: COLORS.dullBg,
    borderRadius: 8,
    paddingTop: OS==='android'?10:15,
    paddingBottom:OS==='android'?10:15,
    paddingHorizontal: 20,
    fontFamily: FONTS.robotoLight,
    color: '#2D2C2C',
    textAlignVertical: 'center',
  },
  titleText: {
    color: COLORS.dullText,
    marginBottom: 5,
    fontFamily: FONTS.robotoLight,
    fontSize: 15,
  },
  placeholderText: {
    color: '#09174B70',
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
