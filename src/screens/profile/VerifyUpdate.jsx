import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
} from 'react-native';
import React, {useEffect} from 'react';
import IMAGES from '../../assets/images/images';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import SmoothPinCodeInput from 'react-native-smooth-pincode-input';
import {useFormik} from 'formik';
import * as yup from 'yup';
import ContainedButton from '../../components/buttons/ContainedButton';
import Icon from 'react-native-vector-icons/Ionicons';
import SCREENS from '../../navigator/screens';

const windowWidth = Dimensions.get('window').width;

const VerifyUpdate = ({navigation, route}) => {
  const handleSubmit = values => {
    return navigation.navigate(SCREENS.updateSuccess);
  };

  const validationSchema = yup.object({
    otp: yup
      .string()
      .min(6, 'Enter a valid 6 digit OTP')
      .required('OTP is required'),
  });

  const formik = useFormik({
    validationSchema,
    enableReinitialize: true,
    initialValues: {
      otp: '',
    },
    onSubmit: values => handleSubmit(values),
  });

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.parentContainer}>
        <View>
          <Image source={IMAGES.verifyOtp} />
          <Text style={styles.titleText}>OTP Verification</Text>
          <Text style={styles.subText}>
            Enter the OTP sent to
            <Text style={styles.mobNum}> +91 {route?.params?.phoneNumber}</Text>
          </Text>
        </View>
        <View style={styles.otpContainer}>
          <View>
            <SmoothPinCodeInput
              placeholder={
                <View
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 25,
                    opacity: 0.3,
                    backgroundColor: COLORS.dullText,
                  }}></View>
              }
              value={formik.values.otp}
              codeLength={6}
              cellSpacing={10}
              containerStyle={styles.otpContainerStyle}
              cellStyle={styles.cellStyle}
              cellStyleFocused={styles.cellStyleFocused}
              textStyle={styles.textStyle}
              onTextChange={code => formik.setFieldValue('otp', code)}
            />
            {formik.errors.otp && formik.touched.otp && (
              <View style={styles.errorStyle}>
                <Icon name="alert-circle-outline" color={'red'} size={13} />
                <Text style={styles.errorText}>{formik?.errors.otp}</Text>
              </View>
            )}
          </View>

          <ContainedButton title={'Verify'} onPress={formik.handleSubmit} />
          <View style={styles.resendOtpContainer}>
            <Text style={styles.notReceived}>Didn’t you receive the OTP? </Text>
            <TouchableOpacity>
              <Text style={styles.resendOtp}>Resend OTP</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default VerifyUpdate;

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: SIZES.marginX,
    overflow: 'hidden',
    gap: 30,
    marginTop: 50,
  },
  imageContainer: {
    gap: 10,
  },
  titleText: {
    fontSize: 18,
    color: COLORS.dullText,
    textAlign: 'center',
    marginTop: 10,
  },
  subText: {
    fontSize: 12,
    color: COLORS.dullText,
    textAlign: 'center',
    fontFamily: 'Roboto',
    fontWeight: '400',
  },
  mobNum: {
    fontWeight: '500',
  },
  otpContainer: {
    width: '100%',
    gap: 20,
  },
  otpContainerStyle: {
    gap: 10,
    width: '100%',
  },
  cellStyle: {
    backgroundColor: COLORS.dullBg,
    borderRadius: 10,
    width: windowWidth / 8,
  },
  cellStyleFocused: {
    borderColor: 'transparent',
  },
  textStyle: {
    fontSize: 14,
    color: COLORS.primaryText,
  },
  resendOtpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  notReceived: {
    textAlign: 'center',
  },
  resendOtp: {
    textAlign: 'center',
    color: COLORS.primary,
    fontFamily: FONTS.robotoMedium,
  },
  errorStyle: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
    marginTop: 5,
  },
  errorText: {
    color: COLORS.error,
    fontSize: 12,
  },
});
