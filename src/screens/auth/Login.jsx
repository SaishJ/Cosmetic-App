import {
  View,
  Text,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  Dimensions,
  Platform,
} from 'react-native';
import React, {useState} from 'react';
import IMAGES from '../../assets/images/images';
import TextField from '../../components/inputs/TextField';
import ContainedButton from '../../components/buttons/ContainedButton';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import {useFormik} from 'formik';
import * as yup from 'yup';
import SCREENS from '../../navigator/screens';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useMutation} from '@tanstack/react-query';
import apis from '../../axios/apis';
import useErrorHandler from '../../hooks/useErrorHandler';
import Toast from 'react-native-toast-message';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {setAuthType, setLoggedIn} from '../../redux/authSlice';
import {setAuthHeaders} from '../../axios/instance';
import {useDispatch} from 'react-redux';

const windowHeight = Dimensions.get('window').height;

const Login = ({navigation}) => {
  const {handleError} = useErrorHandler();
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const loginSchema = yup.object({
    phoneNumber: yup
      .string()
      .min(10, 'Enter a valid 10 digit number')
      .max(10, 'Enter a valid 10 digit number')
      .required('Mobile number is required'),
  });

  const formik = useFormik({
    validationSchema: loginSchema,
    enableReinitialize: true,
    initialValues: {
      phoneNumber: '',
    },
    onSubmit: values => loginMutatuion({mobno: values.phoneNumber}),
  });

  const {mutate: loginMutatuion, isPending} = useMutation({
    mutationKey: ['login'],
    mutationFn: payload => apis.loginUsingMobNo(payload),
    onSuccess: ({data}) => {
      handleLoginSuccess(data);
    },
    onError: error => {
      handleError(error);
    },
  });

  const handleLoginSuccess = ([response]) => {
    try {
      if (response.result !== 1) {
        return Toast.show({type: 'error', text1: response.message});
      }
      Toast.show({
        type: 'success',
        text1: response.message,
      });
      // formik.resetForm();
      navigation.navigate(SCREENS.verifyOtp, {
        mobno: formik.values.phoneNumber,
        cameFrom: 'login',
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleRegisterPress = () => {
    navigation.navigate(SCREENS.createAccount);
  };




  return (
    <KeyboardAvoidingView
      behavior={Platform.OS == 'ios' ? 'padding' : 'height'}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <SafeAreaView style={styles.parenContainer}>
          <View style={styles.imageContainer}>
            <Image source={IMAGES.shillsprofessional} />
          </View>
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Login</Text>
            <TextField
              placeholder={'Enter your mobile number'}
              keyboardType={'phone-pad'}
              formik={formik}
              name={'phoneNumber'}
              maxLength={10}
              onChangeText={val => {
                formik.setFieldValue('phoneNumber', val.replace(/[^0-9]/g, ''));
              }}
            />
            <ContainedButton
              title={'Generate OTP'}
              onPress={formik.handleSubmit}
              loading={isPending}
            />
          </View>
          <View style={styles.registerContainer}>
            <Text>Don’t have an account?</Text>

            <ContainedButton
              title={'Register Now'}
              additionalBtnStyles={{width: '100%'}}
              additionalTextStyles={{fontFamily: FONTS.sourceSansBold}}
              onPress={handleRegisterPress}
            />

          </View>
        </SafeAreaView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Login;

const styles = StyleSheet.create({
  parenContainer: {
    flex: 1,
    minHeight: windowHeight,
  },
  guestContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  imageContainer: {paddingVertical: 80, alignSelf: 'center', marginTop: '15%'},
  loginContainer: {
    width: '100%',
    paddingHorizontal: SIZES.paddingX,
    fontWeight: '500',
    gap: 20,
  },
  loginText: {
    fontSize: 20,
    fontFamily: FONTS.robotoBold,
    color: COLORS.primaryText,
  },
  registerContainer: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    fontFamily: FONTS.robotoMedium,
    padding: SIZES.paddingX,
    width: '100%',
    gap: 10,
    alignItems: 'center',
    marginTop: 170,
    position: 'absolute',
    bottom: 20,
  },
});
