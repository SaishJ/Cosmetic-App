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
  Keyboard,
  BackHandler,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import IMAGES from '../../assets/images/images';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import SmoothPinCodeInput from 'react-native-smooth-pincode-input';
import {useFormik} from 'formik';
import * as yup from 'yup';
import ContainedButton from '../../components/buttons/ContainedButton';
import Icon from 'react-native-vector-icons/Ionicons';
import SCREENS from '../../navigator/screens';
import {useDispatch} from 'react-redux';
import {setAuthType, setIsInfluencer, setLoggedIn} from '../../redux/authSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useMutation} from '@tanstack/react-query';
import apis from '../../axios/apis';
import useErrorHandler from '../../hooks/useErrorHandler';
import Toast from 'react-native-toast-message';
import {setAuthHeaders} from '../../axios/instance';
import AntIcon from 'react-native-vector-icons/MaterialIcons';
import {SafeAreaView} from 'react-native-safe-area-context';
import {OneSignal} from 'react-native-onesignal';

const windowWidth = Dimensions.get('window').width;

const VerifyOtp = ({navigation, route}) => {
  const dispatch = useDispatch();
  const [resendRemainingTime, setResendRemainingTime] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const {handleError} = useErrorHandler();

  // mutations
  const otpMutation = useMutation({
    mutationKey: 'verifyOtp',
    mutationFn: payload => apis.verifyOtp(payload),
    onSuccess: ({data}) => handleSuccess(data),
    onError: error => {
      handleError(error);
    },
  });

  const resendMutation = useMutation({
    mutationKey: 'resentOtp',
    mutationFn: payload => apis.resentOtp(payload),
    onSuccess: ({data}) => handleResendSuccess(data),
    onError: error => {
      handleError(error);
    },
  });

  // mutation success handler
  const handleSuccess = async ([response]) => {
    setIsLoading(true);
    try {
      if (response.result !== 1) {
        return Toast.show({type: 'error', text1: response.message});
      }

      await AsyncStorage.setItem('mobNo', route?.params?.mobno);
      await AsyncStorage.setItem('authToken', response.authtoken);

      setAuthHeaders(response.authtoken, route?.params?.mobno);
      if (route?.params?.cameFrom === 'login') {
        let userData = await apis.getUserDetails();
        const influencer = userData?.data[0]?.INFLUENCER === '1';

        let userType = userData?.data[0]?.USERTYPE;
        OneSignal.login(userData?.data[0]?.MOBNO);
        OneSignal.User.addEmail(userData?.data[0]?.EMAIL);
        await AsyncStorage.setItem('isLoggedIn', 'true');
        dispatch(setIsInfluencer(influencer)); // influencer
        // await AsyncStorage.setItem('authType', '1');
        dispatch(setAuthType(userType));
        dispatch(setLoggedIn(true));
        return;
      }
      navigation.replace(SCREENS.verificationSuccess);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendSuccess = async ([response]) => {
    if (response?.result !== 1) {
      return Toast.show({type: 'error', text1: response.message});
    }
    formik.resetForm();
    Toast.show({
      type: 'success',
      text1: 'OTP sent to registered mobile number',
    });
    setResendRemainingTime(60);
    let remaining = 60;
    let myInterval = setInterval(() => {
      setResendRemainingTime(prev => prev - 1);
      remaining = remaining - 1;
      if (remaining == 0) return clearInterval(myInterval);
    }, 1000);
  };

  const handleSubmit = async values => {
    const payload = {
      mobno: route?.params?.mobno,
      otp: values.otp,
    };
    otpMutation.mutate(payload);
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

  useEffect(() => {
    setResendRemainingTime(60);
    let remaining = 60;
    let myInterval = setInterval(() => {
      setResendRemainingTime(prev => prev - 1);
      remaining = remaining - 1;
      if (remaining == 0) return clearInterval(myInterval);
    }, 1000);

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        return true;
      },
    );

    return () => {
      backHandler.remove();
    };
  }, []);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS == 'ios' ? 'padding' : 'height'}>
      <SafeAreaView>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps={'handled'}>
          <View style={styles.parentContainer}>
            <View style={styles.infoContainer}>
              <Image source={IMAGES.verifyOtp} />
              <Text style={styles.titleText}>OTP Verification</Text>
              <View style={styles.editContainer}>
                <Text style={styles.subText}>Enter the OTP sent to</Text>
                <Text style={styles.mobNum}>
                  +91 {route?.params?.mobno || '0000000000'}
                </Text>
                <TouchableOpacity
                  activeOpacity={SIZES.activeOpacity}
                  onPress={() => navigation.goBack()}
                  style={styles.editBtn}>
                  <AntIcon name="edit" size={12} color={'white'} />
                </TouchableOpacity>
              </View>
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
                  restrictToNumbers={true}
                  onFulfill={() => {
                    Keyboard.dismiss();
                    setTimeout(() => {
                      formik.handleSubmit();
                    }, 0);
                  }}
                />
                {formik.errors.otp && formik.touched.otp && (
                  <View style={styles.errorStyle}>
                    <Icon name="alert-circle-outline" color={'red'} size={13} />
                    <Text style={styles.errorText}>{formik?.errors.otp}</Text>
                  </View>
                )}
              </View>

              <ContainedButton
                title={'Verify'}
                onPress={formik.handleSubmit}
                loading={otpMutation.isPending || isLoading}
              />
              {resendRemainingTime === 0 ? (
                <View style={styles.resendOtpContainer}>
                  <Text style={styles.notReceived}>
                    Didn’t you receive the OTP?{' '}
                  </Text>
                  <TouchableOpacity
                    onPress={() =>
                      resendMutation.mutate({mobno: route.params.mobno})
                    }>
                    <Text style={styles.resendOtp}>Resend OTP</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View>
                  <Text style={styles.resendOtp}>
                    Please wait for{' '}
                    {resendRemainingTime >= 10
                      ? resendRemainingTime
                      : '0' + resendRemainingTime}{' '}
                    seconds before resending the OTP
                  </Text>
                </View>
              )}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default VerifyOtp;

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: SIZES.marginX,
    overflow: 'hidden',
    gap: 30,
    marginTop: 80,
    marginBottom: 20,
  },
  imageContainer: {
    gap: 10,
  },
  titleText: {
    fontSize: 19,
    color: COLORS.dullText,
    textAlign: 'center',
    marginTop: 10,
  },
  infoContainer: {
    alignItems: 'center',
  },
  subText: {
    fontSize: 13,
    color: COLORS.dullText,
    textAlign: 'center',
    fontFamily: FONTS.robotoLight,
    fontWeight: '400',
    justifyContent: 'center',
  },
  editContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editBtn: {
    backgroundColor: COLORS.primary,
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  mobNum: {
    fontSize: 13,
    color: COLORS.dullText,
    textAlign: 'center',
    fontFamily: FONTS.robotoMedium,
    marginHorizontal: 4,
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
