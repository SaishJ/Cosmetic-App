import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import React from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import IMAGES from '../../assets/images/images';

const AboutUs = () => {
  return (
    <ScrollView contentContainerStyle={styles.parentContainer}>
      <View style={{alignSelf: 'center'}}>
        <Image source={IMAGES.aboutUs} />
      </View>
      <View style={styles.aboutContainer}>
        <Text style={styles.aboutTitle}>Who are We?</Text>
        <Text style={styles.aboutDetail}>
          Shills professional founded in 2016 is an all-round beauty and
          skincare brand however since 2020 we are known as a nail-specializing
          company that offers to elevate your beauty standards. A huge growth
          can be witnessed in nails industry after the launch of Shills
          Professional.
        </Text>
        <Text style={styles.aboutDetail}>
          We believe that the best marketing tool we can possibly have is a
          happy customer. We strive every day to make our customers feel valued
          and cherished, and they reward us by sharing their experience with
          friends and family. By continually engaging with customers, delivering
          innovative new products and, and focusing on consistent quality of
          products, we have made a mark on our customers who simply refuse to
          shop from anywhere else. We provide our customers A TOP QUALITY AT AN
          AFFORDABLE PRICE; you tend to get a lot in the product for what you
          pay.
        </Text>
        <Text style={styles.aboutDetail}>
          Nails have established a most prominent role in this beauty world in
          preparation for their shows, prominent designers work with various
          nail brands. And celebrity nail artists tend to design custom looks
          that complement the featured collection that season
        </Text>
        <Text style={styles.aboutDetail}>Anywhere else.</Text>
        <Text style={styles.aboutDetail}>Nails & beauty products </Text>
        <Text style={styles.aboutDetail}>
          Sounds simple, but when you think about it,
        </Text>
        <Text style={styles.aboutDetail}>
          ”great nail polish” Shills professional up hold{' '}
        </Text>
        <Text style={styles.aboutDetail}>
          Some pretty sophisticated qualities{' '}
        </Text>
      </View>
      <View>
        <Image source={IMAGES.aboutUs2} />
      </View>
      <View style={styles.aboutContainer}>
        <Text style={styles.aboutTitle}>About Us</Text>
        <Text style={styles.aboutDetail}>
          Shills professional founded in 2016 is an all-round beauty and
          skincare brand however since 2020 we are known as a nail-specializing
          company that offers to elevate your beauty standards. A huge growth
          can be witnessed in nails industry after the launch of Shills
          Professional.
        </Text>
        <Text style={styles.aboutDetail}>
          We believe that the best marketing tool we can possibly have is a
          happy customer. We strive every day to make our customers feel valued
          and cherished, and they reward us by sharing their experience with
          friends and family. By continually engaging with customers, delivering
          innovative new products and, and focusing on consistent quality of
          products, we have made a mark on our customers who simply refuse to
          shop from anywhere else. We provide our customers A TOP QUALITY AT AN
          AFFORDABLE PRICE; you tend to get a lot in the product for what you
          pay.
        </Text>
        <Text style={styles.aboutDetail}>
          Nails have established a most prominent role in this beauty world in
          preparation for their shows, prominent designers work with various
          nail brands. And celebrity nail artists tend to design custom looks
          that complement the featured collection that season
        </Text>
        <Text style={styles.aboutDetail}>Anywhere else.</Text>
        <Text style={styles.aboutDetail}>Nails & beauty products </Text>
        <Text style={styles.aboutDetail}>
          Sounds simple, but when you think about it,
        </Text>
        <Text style={styles.aboutDetail}>
          ”great nail polish” Shills professional up hold{' '}
        </Text>
        <Text style={styles.aboutDetail}>
          Some pretty sophisticated qualities{' '}
        </Text>
      </View>
    </ScrollView>
  );
};

export default AboutUs;

const styles = StyleSheet.create({
  parentContainer: {
    paddingBottom: 20,
    gap: 20,
  },
  aboutContainer: {
    gap: 10,
    paddingHorizontal: SIZES.paddingX,
  },
  aboutTitle: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.primary,
    fontSize: 20,
    marginBottom: 10,
  },
  aboutDetail: {
    fontFamily: FONTS.robotoLight,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.5,
  },
});
