import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React, {useState} from 'react';
import {SIZES} from '../../theme/theme';
import {useFormik} from 'formik';
import * as yup from 'yup';
import TextField from '../../components/inputs/TextField';
import ContainedButton from '../../components/buttons/ContainedButton';
import SCREENS from '../../navigator/screens';
import CustomDropdown from '../../components/inputs/CustomDropdown';
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import apis from '../../axios/apis';
import useErrorHandler from '../../hooks/useErrorHandler';
import {generateKeyValueOfSameName} from '../../utils/utils';
import {useSelector} from 'react-redux';
import {businessType} from '../../constants/constans';

const BusinessDetails = ({navigation}) => {
  const {handleError} = useErrorHandler();

  const queryClient = useQueryClient();
  const userData = queryClient.getQueryData(['userDetails']);
  const {authType} = useSelector(state => state.auth);

  // mutations
  const {mutate, isPending} = useMutation({
    mutationKey: ['updateBusinessDetails'],
    mutationFn: payload => apis.updateBusinessDetails(payload),
    onSuccess: ({data}) => handleSuccess(data),
    onError: error => handleError(error),
  });

  const handleSuccess = async ([response]) => {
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

    const payload = {
      ...values,
      businessType: values.companyType,
      address: values.streetAddress,
      gstin: values.companyType === 'GST' ? values.gstNumber : '',
      pan: '',
    };

    mutate(payload);
  };

  const validationSchema = yup.object({
    companyType: yup.string().required('Company Type is required'),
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
    businessName: yup
      .string()
      .min(3, 'Business name must be minimum 3 characters long')
      .max(50, 'Business name can be maximum 50 characters long')
      .required('Business name is required')
      .test('no-blank-spaces', 'Blank spaces are not allowed', value => {
        return value === undefined || value.trim() === value;
      }),
    pincode: yup
      .string()
      .min(6, 'Enter a valid 6 digit pincode')
      .max(6, 'Enter a valid 6 digit pincode')
      .required('Pincode is required')
      .test('no-blank-spaces', 'Blank spaces are not allowed', value => {
        return value === undefined || value.trim() === value;
      }),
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
      gstNumber: userData?.data[0]?.GSTIN,
      businessName: userData?.data[0]?.COMPNAME,
      companyType: userData?.data[0]?.BUSSTYPE,
      pincode: userData?.data[0]?.PIN,
      streetAddress: userData?.data[0]?.ADDR,
      area: userData?.data[0]?.AREA,
      city: userData?.data[0]?.CITY,
      country: userData?.data[0]?.COUNTRY,
      state: userData?.data[0]?.STATE,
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

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS == 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={100}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.parentContainer}>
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
            disabled={
              authType === '1' && userData?.data[0]?.BUSSTYPE === 'GST'
                ? true
                : false
            }
          />
          {formik.values.companyType === 'GST' && (
            <TextField
              title="GST Number *"
              placeholder={'Enter GST Number'}
              formik={formik}
              name={'gstNumber'}
              disabled={
                authType === '1' && userData?.data[0]?.BUSSTYPE === 'GST'
                  ? true
                  : false
              }
              autoCapitalize={'characters'}
            />
          )}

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
            placeholder={'Enter house no. , flatno.'}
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
            searchable={true}
            viewMode={'SCROLLVIEW'}
            items={generateKeyValueOfSameName(allCountryData?.data)}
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
          <ContainedButton
            title={'Submit'}
            onPress={formik.handleSubmit}
            additionalBtnStyles={{marginTop: 10, marginBottom: 30}}
            loading={isPending}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default BusinessDetails;

const styles = StyleSheet.create({
  parentContainer: {
    flexGrow: 1,
    paddingBottom:20
  },
  formContainer: {
    paddingTop: 10,
    gap: 20,
    flexGrow: 1,
    paddingHorizontal: SIZES.paddingX,
  },
});
