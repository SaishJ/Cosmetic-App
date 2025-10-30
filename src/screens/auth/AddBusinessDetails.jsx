import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import {useFormik} from 'formik';
import * as yup from 'yup';
import TextField from '../../components/inputs/TextField';
import ContainedButton from '../../components/buttons/ContainedButton';
import SCREENS from '../../navigator/screens';
import CustomDropdown from '../../components/inputs/CustomDropdown';
import {useDispatch} from 'react-redux';
import {setAuthType, setLoggedIn} from '../../redux/authSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useMutation, useQuery} from '@tanstack/react-query';
import useErrorHandler from '../../hooks/useErrorHandler';
import apis from '../../axios/apis';
import Toast from 'react-native-toast-message';
import {generateKeyValueOfSameName} from '../../utils/utils';
import {businessType} from '../../constants/constans';

const BusinessDetails = ({navigation}) => {
  const dispatch = useDispatch();
  const {handleError} = useErrorHandler();

  const validationSchema = yup.object({
    businessName: yup
      .string()
      .min(3, 'Business name must be minimum 3 characters long')
      .max(50, 'Business name can be maximum 50 characters long')
      .required('Business name is required')
      .test('no-blank-spaces', 'Blank spaces are not allowed', value => {
        return value === undefined || value.trim() === value;
      }),
    companyType: yup.string().required('Company Type is required'),
    // gstNumber: yup
    //   .string()
    //   .min(15, 'Enter a valid 15 digit gst number')
    //   .max(15, 'Enter a valid 15 digit gst number')
    //   .required('Gst number is required'),
    gstNumber: yup.string().when('companyType', {
      is: value => value === 'GST',
      then: () =>
        yup
          .string()
          .min(15, 'Enter a valid 15 digit gst number')
          .max(15, 'Enter a valid 15 digit gst number')
          .required('Gst number is required')
          .matches(
            /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z0-9]{1}Z[0-9A-Z]{1}$/,
            'Invalid GST number',
          )
          .test('no-blank-spaces', 'Blank spaces are not allowed', value => {
            return value === undefined || value.trim() === value;
          })
          .test(
            'no-lowercase',
            'Lowercase characters are not allowed',
            value => {
              return !/[a-z]/.test(value); // Ensures no lowercase letters
            },
          ),
    }),
    pincode: yup
      .string()
      .min(6, 'Enter a valid 6 digit pincode')
      .max(6, 'Enter a valid 6 digit pincode')
      .required('Pincode is required'),
    streetAddress: yup
      .string()
      .min(3, 'Street Address must be minimum 3 characters long')
      // .max(50, 'Street Address can be maximum 50 characters long')
      .required('Street Address is required')
      .test('no-blank-spaces', 'Blank spaces are not allowed', value => {
        return value === undefined || value.trim() === value;
      }),
    area: yup
      .string()
      .min(3, 'Area must be minimum 3 characters long')
      .max(50, 'Area can be maximum 50 characters long')
      .required('Area is required')
      .test('no-blank-spaces', 'Blank spaces are not allowed', value => {
        return value === undefined || value.trim() === value;
      }),
    city: yup
      .string()
      .min(3, 'City must be minimum 3 characters long')
      .max(50, 'City can be maximum 50 characters long')
      .required('City is required'),
    state: yup.string().required('State is required'),
    country: yup.string().required('Country Type is required'),
  });

  const formik = useFormik({
    validationSchema,
    enableReinitialize: true,
    initialValues: {
      gstNumber: '',
      businessName: '',
      companyType: '',
      pincode: '',
      streetAddress: '',
      area: '',
      city: '',
      country: '',
      state: '',
    },
    onSubmit: values => handleSubmit(values),
  });

  const {data: allCountryData, isLoading: allCountryLoading} = useQuery({
    queryKey: ['allCountries'],
    queryFn: () => apis.getAllCountries(),
  });

  const {data: allStateData, isLoading: allStateLoading} = useQuery({
    queryKey: ['allStates'],
    queryFn: () => apis.getAllStates(formik.values.country),
    enabled: formik.values.country.length ? true : false,
  });

  const {data: allCityData, isLoading: allCitiesLoading} = useQuery({
    queryKey: ['allCities', formik.values.state],
    queryFn: () => apis.getAllCities(formik.values.state),
    enabled: formik.values.state.length ? true : false,
  });

  // mutations
  const businessDetailsMutation = useMutation({
    mutationKey: 'addBusinessDetails',
    mutationFn: payload => apis.addBusinessDetails(payload),
    onSuccess: ({data}) => handleSuccess(data),
    onError: error => handleError(error),
  });

  // mutation success
  const handleSuccess = async ([response]) => {
    try {
      if (response.result !== 1) {
        return Toast.show({type: 'error', text1: response.message});
      }
      await AsyncStorage.setItem('isLoggedIn', 'true');
      await AsyncStorage.setItem('authType', '1');
      dispatch(setAuthType('1'));
      navigation.navigate(SCREENS.registrationSuccess);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = values => {
    const payload = {
      ...values,
      businessType: values.companyType,
      address: values.streetAddress,
      gstin: values.gstNumber,
      pan: '',
    };
    businessDetailsMutation.mutate(payload);
  };

  const handleSkip = async () => {
    if (businessDetailsMutation.isPending) return;
    dispatch(setAuthType('0'));
    dispatch(setLoggedIn(true));
    AsyncStorage.setItem('isLoggedIn', 'true');
    AsyncStorage.setItem('authType', '0');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS == 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={100} >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.parentContainer}
        keyboardShouldPersistTaps={'handled'}>
        <View style={styles.headContainer}>
          <View style={styles.headText}>
            <Text style={styles.stepText}>
              Step 2 : <Text style={styles.title}> Business Details</Text>
            </Text>
            <TouchableOpacity
              style={styles.skipBtn}
              activeOpacity={SIZES.activeOpacity}
              onPress={handleSkip}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.stepParent}></View>
        </View>
        <View style={styles.formContainer}>
          <TextField
            title="Business Name *"
            placeholder={'Enter business name'}
            formik={formik}
            name={'businessName'}
          />
          <CustomDropdown
            title={'Company Type*'}
            placeholder={'Select type'}
            formik={formik}
            name={'companyType'}
            items={businessType}
            // setItems={setCompanyData}
            viewMode={'SCROLLVIEW'}
          />
          {formik.values.companyType === 'GST' ? (
            <TextField
              title="GST Number *"
              placeholder={'Enter GST Number'}
              formik={formik}
              name={'gstNumber'}
              autoCapitalize={'characters'}
            />
          ) : null}
          <TextField
            title="Pin Code*"
            placeholder={'Enter pincode'}
            keyboardType={'numeric'}
            formik={formik}
            name={'pincode'}
            maxLength={6}
            onChangeText={val => {
              formik.setFieldValue('pincode', val.replace(/[^0-9]/g, ''));
            }}
          />
          <TextField
            title="Street Address *"
            placeholder={'Enter house no. , flat no.'}
            formik={formik}
            name={'streetAddress'}
            multiline={true}
            minHeight={3*40}
            textAlignVertical={"top"}
            paddingVertical={15}
            
          />
          <TextField
            title="Area *"
            placeholder={'Enter area name'}
            formik={formik}
            name={'area'}
          />
          <CustomDropdown
            title={'Country *'}
            placeholder={'Select country'}
            formik={formik}
            name={'country'}
            loading={allCountryLoading}
            items={generateKeyValueOfSameName(allCountryData?.data)}
            viewMode={'SCROLLVIEW'}
          />
          <CustomDropdown
            title={'State *'}
            placeholder={'Select state'}
            formik={formik}
            name={'state'}
            loading={allStateLoading}
            searchable={true}
            items={generateKeyValueOfSameName(allStateData?.data)}
          />
          <CustomDropdown
            title={'City *'}
            placeholder={'Select city'}
            formik={formik}
            name={'city'}
            loading={allCitiesLoading}
            searchable={true}
            items={generateKeyValueOfSameName(allCityData?.data)}
          />
        </View>
        <View>
          <ContainedButton
            title={'Submit'}
            onPress={formik.handleSubmit}
            additionalBtnStyles={{marginVertical: 30}}
            loading={businessDetailsMutation.isPending}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default BusinessDetails;

const styles = StyleSheet.create({
  parentContainer: {
    paddingHorizontal: SIZES.paddingX,
    paddingBottom:20
  },
  headContainer: {
    paddingTop: SIZES.paddingY,
    gap: 10,
  },
  headText: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  stepText: {
    fontFamily: FONTS.robotoLight,
  },
  title: {
    fontFamily: FONTS.robotoMedium,
  },
  skipBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 50,
    height: 30,
    width: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skipText: {
    color: COLORS.secondaryText,
    fontSize: 13,
  },
  stepParent: {
    backgroundColor: COLORS.primary,
    height: 5,
    width: '100%',
    borderRadius: 50,
    overflow: 'hidden',
  },

  formContainer: {
    paddingTop: 25,
    gap: 20,
  },
});
