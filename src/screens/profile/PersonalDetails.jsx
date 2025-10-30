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
import {useMutation, useQueryClient} from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import apis from '../../axios/apis';
import useErrorHandler from '../../hooks/useErrorHandler';

const PersonalDetails = ({navigation}) => {
  const {handleError} = useErrorHandler();

  const queryClient = useQueryClient();
  const userData = queryClient.getQueryData(['userDetails']);

  // mutations
  const {mutate, isPending} = useMutation({
    mutationKey: ['updatePersonalDetails'],
    mutationFn: payload => apis.updatePersonalDetails(payload),
    onSuccess: ({data}) => handleSuccess(data),
    onError: error => handleError(error),
  });

  // mutation success
  const handleSuccess = ([response]) => {
    try {
      if (response.result !== 1) {
        return Toast.show({type: 'error', text1: 'Something Went Wrong'});
      }
      queryClient.invalidateQueries({queryKey: ['userDetails']});
      navigation.replace(SCREENS.updateSuccess);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = values => {
    if (!formik.dirty) {
      return Toast.show({type: 'info', text1: 'No details were updated'});
    }

    mutate(values);
  };

  const validationSchema = yup.object({
    name: yup
      .string()
      .min(2, 'Name must be minimum 3 characters long')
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
      .required('Email id is required'),
  });

  const formik = useFormik({
    validationSchema,
    enableReinitialize: true,
    initialValues: {
      name: userData?.data[0]?.USERNAME,
      email: userData?.data[0]?.EMAIL,
      mobno: userData?.data[0]?.MOBNO,
    },
    onSubmit: values => handleSubmit(values),
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.parentContainer}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flex: 1}}
        keyboardShouldPersistTaps="handled">
        <View style={styles.formContainer}>
          <TextField
            title="Name *"
            placeholder={'Enter name'}
            formik={formik}
            name={'name'}
          />
          <TextField
            title="Mobile Number *"
            placeholder={'Enter mobile number'}
            keyboardType={'phone-pad'}
            formik={formik}
            name={'mobno'}
            disabled={true}
            maxLength={10}
          />
          <TextField
            title="Email Id *"
            placeholder={'Enter email id'}
            keyboardType={'email-address'}
            formik={formik}
            name={'email'}
            autoCapitalize="none"
            disabled={true}
          />
        </View>
        <View>
          <ContainedButton
            title={'Save'}
            onPress={formik.handleSubmit}
            loading={isPending}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default PersonalDetails;

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
    paddingHorizontal: SIZES.paddingX,
    paddingVertical: SIZES.paddingY,
  },
  formContainer: {
    gap: 20,
    paddingBottom: 30,
  },
});
