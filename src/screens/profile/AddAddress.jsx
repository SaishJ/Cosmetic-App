import {
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  StyleSheet,
  ScrollView,
  Platform,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import {useFormik} from 'formik';
import * as yup from 'yup';
import TextField from '../../components/inputs/TextField';
import ContainedButton from '../../components/buttons/ContainedButton';
import SCREENS from '../../navigator/screens';
import CustomDropdown from '../../components/inputs/CustomDropdown';
import SuccessModal from '../../components/modals/SuccessModal';
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import apis from '../../axios/apis';
import {generateKeyValueOfSameName} from '../../utils/utils';
import useErrorHandler from '../../hooks/useErrorHandler';
import Toast from 'react-native-toast-message';

const AddAddress = ({navigation, route}) => {
  const queryClient = useQueryClient();

  const {handleError} = useErrorHandler();
  const [successModalOpen, setSuccessModalOpen] = useState(false);

  const {data: allStateData} = useQuery({
    queryKey: ['allStates'],
    queryFn: () => apis.getAllStates('INDIA'),
  });

  const {mutate: addAddressMutate, isPending: addAddressLoading} = useMutation({
    mutationKey: ['addAddress'],
    mutationFn: payload => apis.addAddress(payload),
    onSuccess: () => {
      setSuccessModalOpen(true);
      queryClient.invalidateQueries({queryKey: ['savedAddress']});
    },
    onError: error => handleError(error),
  });

  const {mutate: editAddressMutate, isPending: editAddressLoading} =
    useMutation({
      mutationKey: ['addAddress'],
      mutationFn: payload =>
        apis.editAddress(route?.params?.oldAddress?.SER_NO, payload),
      onSuccess: () => {
        setSuccessModalOpen(true);
        queryClient.invalidateQueries({queryKey: ['savedAddress']});
      },
      onError: error => handleError(error),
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
      .max(10, 'Enter a vaild 10 digit number')
      .required('Mobile number is required'),
    pincode: yup
      .string()
      .min(6, 'Enter a valid 6 digit pincode')
      .max(6, 'Enter a valid 6 digit pincode')
      .required('Pincode is required')
      .test('no-blank-spaces', 'Blank spaces are not allowed', value => {
        return value === undefined || value.trim() === value;
      }),
    address: yup
      .string()
      .min(3, 'Address must be minimum 3 characters long')
      // .max(50, 'Address can be maximum 50 characters long')
      .required('Address is required')
      .test('no-blank-spaces', 'Blank spaces are not allowed', value => {
        return value === undefined || value.trim() === value;
      }),
    area: yup
      .string()
      .min(3, 'Locality must be minimum 3 characters long')
      .max(50, 'Locality can be maximum 50 characters long')
      .required('Locality is required')
      .test('no-blank-spaces', 'Blank spaces are not allowed', value => {
        return value === undefined || value.trim() === value;
      }),
    state: yup.string().required('State is required'),
    city: yup
      .string()
      .min(3, 'City must be minimum 3 characters long')
      .max(50, 'City can be maximum 50 characters long')
      .required('City is required'),
  });

  const formik = useFormik({
    validationSchema,
    enableReinitialize: true,
    initialValues: {
      mobno: route?.params?.oldAddress?.MOBNO || '',
      name: route?.params?.oldAddress?.NAME || '',
      pincode: route?.params?.oldAddress?.PIN || '',
      address: route?.params?.oldAddress?.ADDR || '',
      area: route?.params?.oldAddress?.AREA || '',
      state: route?.params?.oldAddress?.STATE || '',
      city: route?.params?.oldAddress?.CITY || '',
      country: 'INDIA',
    },
    onSubmit: values => {
      if (!formik.dirty) {
        return Toast.show({type: 'info', text1: 'No details were updated'});
      }
      route.name === SCREENS.addNewAddress
        ? addAddressMutate(values)
        : editAddressMutate(values);
    },
  });

  const {data: allCityData, isLoading: allCitiesLoading} = useQuery({
    queryKey: ['allCities', formik.values.state],
    queryFn: () => apis.getAllCities(formik.values.state),
    enabled: formik.values.state.length ? true : false,
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS == 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={100} >
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{flexGrow: 1}}
        
        contentContainerStyle={styles.parentContainer}>
        <View style={styles.formContainer}>
          <Text style={styles.titleText}>Contact Details</Text>
          <TextField
            title="Name *"
            placeholder={'Enter name'}
            formik={formik}
            name={'name'}
          />
          <TextField
            title="Mobile Number *"
            placeholder={'Enter mobile number'}
            formik={formik}
            name={'mobno'}
            keyboardType={'numeric'}
            maxLength={10}
          />
          <Text style={styles.titleText}>Address</Text>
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
            title="Address(House No, Building, Street, Area) *"
            placeholder={'Enter Address'}
            formik={formik}
            name={'address'}
            numberOfLines={3}
            multiline={true}
            minHeight={3*40}
            textAlignVertical={"top"}
            paddingVertical={15}
          />
          <TextField
            title="Locality / Town * "
            placeholder={'Enter Locality / Town '}
            formik={formik}
            name={'area'}
          />
          <CustomDropdown
            title={'State *'}
            placeholder={'Select state'}
            formik={formik}
            name={'state'}
            items={generateKeyValueOfSameName(allStateData?.data || [])}
            // setItems={setStateData}
            searchable={true}
          />
          <CustomDropdown
            title={'City *'}
            placeholder={'Select City'}
            formik={formik}
            name={'city'}
            items={generateKeyValueOfSameName(allCityData?.data || [])}
            // setItems={setCityData}
            loading={allCitiesLoading}
            searchable={true}
          />
        </View>
        <View>
          <ContainedButton
            title={
              route.name === SCREENS.addNewAddress
                ? 'Add Address'
                : 'Save Address'
            }
            onPress={formik.handleSubmit}
            loading={addAddressLoading || editAddressLoading}
            additionalBtnStyles={{marginVertical: 30}}
          />
        </View>
        <SuccessModal
          isOpen={successModalOpen}
          handleClose={() => setSuccessModalOpen(false)}
          content={'Address Saved Successfully'}
          btnText={'Continue'}
          handlePress={() => {
            navigation.goBack();
          }}
          additionalModalStyles={{marginHorizontal: 10}}
          additionalBtnStyles={{marginHorizontal: 40}}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default AddAddress;

const styles = StyleSheet.create({
  parentContainer: {
    flexGrow: 1,
    paddingBottom:20,
    paddingHorizontal: SIZES.paddingX,
  },
  formContainer: {
    paddingTop: 10,
    gap: 20,
    flexGrow: 1,
  },
  titleText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 15,
    textTransform: 'uppercase',
    marginTop: 10,
  },
});
