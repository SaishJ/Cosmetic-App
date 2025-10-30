import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  Linking,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import IMAGES from '../../assets/images/images';
import FeatherIcon from 'react-native-vector-icons/Feather';
import AwesomIcon from 'react-native-vector-icons/FontAwesome';
import TextField from '../../components/inputs/TextField';
import * as yup from 'yup';
import {useFormik} from 'formik';
import ContainedButton from '../../components/buttons/ContainedButton';
import {useQueryClient} from '@tanstack/react-query';
import {useSelector} from 'react-redux';
const ContactUs = () => {
  const queryClient = useQueryClient();
  const userData = queryClient.getQueryData(['userDetails'])?.data;

  const {isGuestUser} = useSelector(state => state.auth);

  const handleSubmit = async values => {
    let feedback = `Name: ${values?.name}\nEmail: ${values?.email}\n Mobile number: ${values.phoneNumber}\nMessage: ${values.message}`;
    await Linking.openURL(
      `https://api.whatsapp.com/send?phone=918591652013&text=${feedback}`,
    );
  };

  const handleCall = values => {
    Linking.openURL(`tel:${values}`);
  };

  const handleWhatsapp = values => {
    Linking.openURL(`https://api.whatsapp.com/send?phone=91${values}`);
  };

  const handleMail = values => {
    Linking.openURL(`mailto:${values}`);
  };

  const validationSchema = yup.object({
    name: yup
      .string()
      .min(3, 'Name must be minimum 3 characters long')
      .max(50, 'Name can be maximum 50 characters long')
      .required('Name is required'),
    phoneNumber: yup
      .string()
      .min(10, 'Enter a valid 10 digit number')
      .max(10, 'Enter a valid 10 digit number')
      .required('Mobile number is required'),
    email: yup
      .string()
      .email('Please enter a valid email address')
      .required('Email is required'),
    message: yup
      .string()
      .min(3, 'Message must be minimum 3 characters long')
      .max(50, 'Message can be maximum 50 characters long')
      .required('Message is required')
      .test('no-blank-spaces', 'Blank spaces are not allowed', value => {
        return value === undefined || value.trim() === value;
      }),
  });

  const formik = useFormik({
    validationSchema,
    enableReinitialize: true,
    initialValues: {
      name: userData[0]?.USERNAME,
      email: userData[0]?.EMAIL,
      phoneNumber: userData[0]?.MOBNO,
      message: '',
    },
    onSubmit: values => handleSubmit(values),
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS == 'ios' ? 120 : 100}>
      <ScrollView
        contentContainerStyle={styles.parentContainer}
        style={{flexGrow: 1}}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps={'handled'}>
        <View style={styles.headContainer}>
          <Text style={styles.headTitle}>Connect with us</Text>
          <Text style={styles.headSubTitle}>
            We are dedicated to providing our customers with the best possible
            shopping experience, and we believe that effective communication is
            key. Please take a moment to review the following information and
            get in touch with us if you have any questions or concerns.
          </Text>
        </View>
        <View style={styles.infoParent}>
          <View style={styles.infoHead}>
            <Image source={IMAGES.customerSupport} />
            <Text style={styles.infoTitle}>Customer Support</Text>
          </View>
          <View style={styles.infoChild}>
            <View style={styles.imageContainer}>
              <FeatherIcon name="phone" size={20} />
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => handleCall('8591652013')}>
              <Text style={styles.infoText}>8591652013</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.infoChild}>
            <View style={styles.imageContainer}>
              <FeatherIcon name="mail" size={20} />
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => handleMail('support@shillsprofessional.com')}>
              <Text style={styles.infoText}>
                support@shillsprofessional.com
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.infoChild}>
            <View style={styles.imageContainer}>
              <AwesomIcon name="whatsapp" color="green" size={22} />
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => handleWhatsapp('8591652013')}>
              <Text style={styles.infoText}>8591652013</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.infoParent}>
          <View style={styles.infoHead}>
            <Image source={IMAGES.customerEngagement} />
            <Text style={styles.infoTitle}>Media/ Partnerships</Text>
          </View>
          <View style={styles.infoChild}>
            <View style={styles.imageContainer}>
              <FeatherIcon name="phone" size={20} />
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => handleCall('8591652013')}>
              <Text style={styles.infoText}>8591652013</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.infoChild}>
            <View style={styles.imageContainer}>
              <FeatherIcon name="mail" size={20} />
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => handleMail('media@shillsprofessional.com')}>
              <Text style={styles.infoText}>media@shillsprofessional.com</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.infoChild}>
            <View style={styles.imageContainer}>
              <AwesomIcon name="whatsapp" color="green" size={22} />
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => handleWhatsapp('8591652013')}>
              <Text style={styles.infoText}>8591652013</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.infoParent}>
          <View style={styles.infoHead}>
            <Image source={IMAGES.locationIcon} />
            <Text style={styles.infoTitle}>Address</Text>
          </View>
          <Text style={styles.addressText}>
            16, Building no 282, 1st floor, Abdul Rehman street Mumbai-400003
          </Text>
        </View>
        {!isGuestUser && (
          <View style={styles.formContainer}>
            <Text style={styles.headTitle}>Send us a message</Text>
            <TextField
              title="Name *"
              placeholder={'Enter name'}
              formik={formik}
              name={'name'}
              disabled={true}
            />
            <TextField
              title="Mobile Number *"
              placeholder={'Enter mobile number'}
              keyboardType={'phone-pad'}
              formik={formik}
              name={'phoneNumber'}
              disabled={true}
            />
            <TextField
              title="Email *"
              placeholder={'Enter email'}
              keyboardType={'email-address'}
              formik={formik}
              name={'email'}
              autoCapitalize="none"
              disabled={true}
            />
            <TextField
              title="Message *"
              placeholder={'Enter Message'}
              formik={formik}
              name={'message'}
              multiline={true}
              minHeight={3 * 40}
              textAlignVertical={'top'}
            />
            <ContainedButton title={'Submit'} onPress={formik.handleSubmit} />
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default ContactUs;

const styles = StyleSheet.create({
  parentContainer: {
    paddingHorizontal: SIZES.paddingX,
    paddingTop: 10,
    paddingBottom: 20,
    gap: 30,
  },
  headContainer: {
    gap: 10,
  },
  headTitle: {
    fontSize: 20,
    fontFamily: FONTS.robotoLight,
    color: COLORS.primary,
  },
  headSubTitle: {
    fontFamily: FONTS.robotoLight,
    fontSize: 13,
    lineHeight: 20,
  },
  infoHead: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    marginBottom: 5,
  },
  infoTitle: {
    fontFamily: FONTS.robotoLight,
    fontSize: 15,
    color: COLORS.primary,
  },
  infoParent: {
    gap: 8,
  },
  infoChild: {
    flexDirection: 'row',
  },
  imageContainer: {
    width: 30,
  },
  infoText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 13,
  },
  addressText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 13,
    lineHeight: 20,
    letterSpacing: 0.5,
  },
  formContainer: {
    gap: 25,
  },
});
