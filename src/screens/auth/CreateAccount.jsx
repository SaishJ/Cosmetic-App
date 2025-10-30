import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import {useFormik} from 'formik';
import * as yup from 'yup';
import TextField from '../../components/inputs/TextField';
import ContainedButton from '../../components/buttons/ContainedButton';
import SCREENS from '../../navigator/screens';
import {useMutation} from '@tanstack/react-query';
import apis from '../../axios/apis';
import useErrorHandler from '../../hooks/useErrorHandler';
import Toast from 'react-native-toast-message';

const CreateAccount = ({navigation}) => {
  const {handleError} = useErrorHandler();

  const handleSuccess = ([response]) => {
    if (response.result !== 1) {
      return Toast.show({type: 'error', text1: response.message});
    }
    Toast.show({
      type: 'success',
      text1: 'OTP sent to registered mobile number',
    });
    navigation.navigate(SCREENS.verifyOtp, {mobno: formik.values.mobno});
  };

  const {mutate: createAccountMutaion, isPending} = useMutation({
    mutationKey: ['createAccount'],
    mutationFn: payload => apis.createAccount(payload),
    onSuccess: ({data}) => {
      handleSuccess(data);
    },
    onError: error => {
      handleError(error);
    },
  });

  const validationSchema = yup.object({
    name: yup
      .string()
      .min(3, 'Name must be minimum 3 characters long')
      .max(50, 'Name can be maximum 50 characters long')
      .required('Name is required')
      .test('no-blank-spaces', 'Blank spaces are not allowed', value => {
        return value === undefined || value.trim() === value;
      }),
    mobno: yup
      .string()
      .min(10, 'Enter a valid 10 digit number')
      .max(10, 'Enter a valid 10 digit number')
      .required('Mobile number is required'),
    email: yup
      .string()
      .email('Please enter a valid email address')
      .required('Email id is required')
      .test('no-blank-spaces', 'Blank spaces are not allowed', value => {
        return value === undefined || value.trim() === value;
      }),
  });

  const formik = useFormik({
    validationSchema,
    enableReinitialize: true,
    initialValues: {
      name: '',
      email: '',
      mobno: '',
    },
    onSubmit: values => createAccountMutaion(values),
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS == 'ios' ? 'padding' : 'height'}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <View style={styles.parentContainer}>
          <View style={styles.headText}>
            <Text style={styles.stepText}>
              Step 1 : <Text style={styles.title}> Personal Details</Text>
            </Text>
            <View style={styles.stepParent}>
              <View style={styles.stepChild}></View>
            </View>
          </View>
          <View style={styles.formContainer}>
            <TextField
              title="Name *"
              placeholder={'Enter name'}
              formik={formik}
              name={'name'}
              autoCapitalize={'words'}
            />
            <TextField
              title="Mobile Number *"
              placeholder={'Enter mobile number'}
              keyboardType={'phone-pad'}
              formik={formik}
              name={'mobno'}
              maxLength={10}
              onChangeText={val => {
                formik.setFieldValue('mobno', val.replace(/[^0-9]/g, ''));
              }}
            />
            <TextField
              title="E-mail Id *"
              placeholder={'Enter email id'}
              formik={formik}
              name={'email'}
              keyboardType={'email-address'}
              autoCapitalize="none"
            />
          </View>
          <View>
            <ContainedButton
              title={'Verify via OTP'}
              onPress={formik.handleSubmit}
              loading={isPending}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default CreateAccount;

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
    paddingHorizontal: SIZES.paddingX,
    paddingVertical: SIZES.paddingY,
  },
  headText: {
    gap: 10,
  },
  stepText: {
    fontFamily: FONTS.robotoLight,
  },
  title: {
    fontFamily: FONTS.robotoMedium,
  },
  stepParent: {
    backgroundColor: COLORS.dullBg,
    height: 5,
    borderRadius: 50,
    overflow: 'hidden',
  },
  stepChild: {
    backgroundColor: COLORS.primary,
    height: 5,
    width: '50%',
    borderRadius: 50,
  },
  formContainer: {
    paddingTop: 25,
    gap: 20,
    paddingBottom: 30,
  },
});
