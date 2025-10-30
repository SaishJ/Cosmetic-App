import {
  View,
  Text,
  ScrollView,
  StyleSheet,

} from 'react-native';
import React from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';

const PrivacyPolicy = () => {
  return (
    <ScrollView contentContainerStyle={styles.parentContainer}>
      <View style={styles.subContainer}>
        <Text style={styles.descText}>
          At shillsprofessionals.com, accessible from
          https://shillsprofessional.com/, one of our main priorities is the
          privacy of our visitors. This Privacy Policy document contains types
          of information that is collected and recorded by
          shillsprofessionals.com and how we use it.
        </Text>
        <Text style={styles.descText}>
          If you have additional questions or require more information about our
          Privacy Policy, do not hesitate to contact us.
        </Text>
        <Text style={styles.descText}>
          This Privacy Policy applies only to our online activities and is valid
          for visitors to our app with regards to the information that they
          shared and/or collect in shillsprofessionals.com. This policy is not
          applicable to any information collected offline or via channels other
          than this app. Our Privacy Policy was created with the help of the
          Free Privacy Policy Generator.
        </Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>Consent</Text>
        <Text style={styles.descText}>
          By using our app, you hereby consent to our Privacy Policy and
          agree to its terms.
        </Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>Information we collect</Text>
        <Text style={styles.descText}>
          The personal information that you are asked to provide, and the
          reasons why you are asked to provide it, will be made clear to you at
          the point we ask you to provide your personal information.
        </Text>
        <Text style={styles.descText}>
          If you contact us directly, we may receive additional information
          about you such as your name, email address, phone number, the contents
          of the message and/or attachments you may send us, and any other
          information you may choose to provide.
        </Text>
        <Text style={styles.descText}>
          When you register for an Account, we may ask for your contact
          information, including items such as name, company name, address,
          email address, and telephone number.
        </Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>How we use your information</Text>
        <Text style={styles.descText}>
          We use the information we collect in various ways, including to:
        </Text>
        <View style={styles.listContainer}>
          <Text style={styles.listItem}>
            • Provide, operate, and maintain our app
          </Text>
          <Text style={styles.listItem}>
            • Improve, personalize, and expand our app
          </Text>
          <Text style={styles.listItem}>
            • Understand and analyze how you use our app
          </Text>
          <Text style={styles.listItem}>
            • Develop new products, services, features, and functionality
          </Text>
          <Text style={styles.listItem}>
            • Communicate with you, either directly or through one of our
            partners, including for customer service, to provide you with
            updates and other information relating to the app, and for
            marketing and promotional purposes
          </Text>
          <Text style={styles.listItem}>• Send you emails</Text>
          <Text style={styles.listItem}>• Find and prevent fraud</Text>
        </View>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>Log Files</Text>
        <Text style={styles.descText}>
          shillsprofessionals.com follows a standard procedure of using log
          files. These files log visitors when they visit apps. All hosting
          companies do this and a part of hosting services’ analytics. The
          information collected by log files include internet protocol (IP)
          addresses, browser type, Internet Service Provider (ISP), date and
          time stamp, referring/exit pages, and possibly the number of clicks.
          These are not linked to any information that is personally
          identifiable. The purpose of the information is for analyzing trends,
          administering the site, tracking users’ movement on the app, and
          gathering demographic information
        </Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>
          Advertising Partners Privacy Policies
        </Text>
        <Text style={styles.descText}>
          You may consult this list to find the Privacy Policy for each of the
          advertising partners of shillsprofessionals.com.
        </Text>
        <Text style={styles.descText}>
          Third-party ad servers or ad networks uses technologies like cookies,
          JavaScript, or Web Beacons that are used in their respective
          advertisements and links that appear on shillsprofessionals.com, which
          are sent directly to users’ browser. They automatically receive your
          IP address when this occurs. These technologies are used to measure
          the effectiveness of their advertising campaigns and/or to personalize
          the advertising content that you see on apps that you visit.
        </Text>
        <Text style={styles.descText}>
          Note that shillsprofessionals.com has no access to or control over
          these cookies that are used by third-party advertisers.
        </Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>
          CCPA Privacy Rights (Do Not Sell My Personal Information)
        </Text>
        <Text style={styles.descText}>
          Under the CCPA, among other rights, California consumers have the
          right to:
        </Text>
        <Text style={styles.descText}>
          Request that a business that collects a consumer’s personal data
          disclose the categories and specific pieces of personal data that a
          business has collected about consumers.
        </Text>
        <Text style={styles.descText}>
          Request that a business delete any personal data about the consumer
          that a business has collected
        </Text>
        <Text style={styles.descText}>
          Request that a business that sells a consumer’s personal data, not
          sell the consumer’s personal data.
        </Text>
        <Text style={styles.descText}>
          If you make a request, we have one month to respond to you. If you
          would like to exercise any of these rights, please contact us.
        </Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>GDPR Data Protection Rights</Text>
        <Text style={styles.descText}>
          We would like to make sure you are fully aware of all of your data
          protection rights. Every user is entitled to the following:
        </Text>
        <Text style={styles.descText}>
          The right to access – You have the right to request copies of your
          personal data. We may charge you a small fee for this service.
        </Text>
        <Text style={styles.descText}>
          The right to rectification – You have the right to request that we
          correct any information you believe is inaccurate. You also have the
          right to request that we complete the information you believe is
          incomplete.
        </Text>
        <Text style={styles.descText}>
          The right to erasure – You have the right to request that we erase
          your personal data, under certain conditions.
        </Text>
        <Text style={styles.descText}>
          The right to restrict processing – You have the right to request that
          we restrict the processing of your personal data, under certain
          conditions.
        </Text>
        <Text style={styles.descText}>
          The right to object to processing – You have the right to object to
          our processing of your personal data, under certain conditions.
        </Text>
        <Text style={styles.descText}>
          The right to object to processing – You have the right to object to
          our processing of your personal data, under certain conditions.
        </Text>
        <Text style={styles.descText}>
          The right to data portability – You have the right to request that we
          transfer the data that we have collected to another organization, or
          directly to you, under certain conditions.
        </Text>
        <Text style={styles.descText}>
          If you make a request, we have one month to respond to you. If you
          would like to exercise any of these rights, please contact us.
        </Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>Children’s Information</Text>
        <Text style={styles.descText}>
          You may consult this list to find the Privacy Policy for each of the
          advertising partners of shillsprofessionals.com.
        </Text>
        <Text style={styles.descText}>
          Another part of our priority is adding protection for children while
          using the internet. We encourage parents and guardians to observe,
          participate in, and/or monitor and guide their online activity.
        </Text>
        <Text style={styles.descText}>
          shillsprofessionals.com does not knowingly collect any Personal
          Identifiable Information from children under the age of 13. If you
          think that your child provided this kind of information on our
          app, we strongly encourage you to contact us immediately and we
          will do our best efforts to promptly remove such information from our
          records.
        </Text>
      </View>
    </ScrollView>
  );
};

export default PrivacyPolicy;

const styles = StyleSheet.create({
  parentContainer: {
    paddingBottom: 20,
    gap: 20,
    paddingHorizontal: SIZES.paddingX,
    marginTop:10
  },
  titleText: {
    fontFamily: FONTS.robotoMedium,
    color: COLORS.primary,
  },
  descText: {
    fontFamily: FONTS.robotoLight,
    lineHeight: 20,
  },
  subContainer: {
    gap: 10,
  },
  listContainer: {
    gap: 5,
  },
  listItem: {
    fontFamily: FONTS.robotoLight,
    marginLeft: 5,
    lineHeight: 20,
  },
});
