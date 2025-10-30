import React, {useEffect, useRef, useState} from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  Animated,
  Clipboard,
  Alert,
} from 'react-native';
import Share from 'react-native-share';
import Toast from 'react-native-toast-message';

import {COLORS, FONTS, SIZES} from '../../theme/theme';
import IMAGES from '../../assets/images/images';

export default function MyAffiliatesCard({item}) {
  const [open, setOpen] = useState(false);
  const [terms, setTerms] = useState([
    item.TERMS1,
    item.TERMS2,
    item.TERMS3,
    item.TERMS4,
  ]);
  const animatedHeight = useRef(new Animated.Value(0)).current;
  const contentHeight = useRef(0);
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const arrowRotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const handleSharePress = async () => {
    try {
      const inputDate = item.ENDDATE?.split(' ')[0];
      const couponCode = item.COUPAN_CODE;
      const discount = item.DISCOUNT;

      const [month, day, year] = inputDate.split('/').map(Number);

      const date = new Date(year, month - 1, day);
      const formattedDate = date
        .toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })
        .toUpperCase();

      let message = `🎉 Special Offer Alert! 🎉

Use coupon code **${couponCode}** to get **${discount}% OFF** on your purchase! 🛍️✨ 
Hurry up, the offer is valid until **${formattedDate}**. 

Don't miss out on this amazing deal! 😍
👉 Shop now: https://shillsprofessional.com

Happy Shopping! 🛒`;

      Share.open({
        message: message,
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(animatedHeight, {
        toValue: open ? contentHeight.current+10 : 0,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(rotateAnim, {
        toValue: open ? 1 : 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [open]);

  return (
    <View style={styles.container}>
      <View style={styles.buttonSection}>
        <View style={styles.buttonSectionLeft}>
          <Text style={styles.code}>{item.COUPAN_CODE}</Text>
          <Text style={styles.shortDetail}>{item.COUPAN_NAME}</Text>
          <TouchableOpacity onPress={() => setOpen(!open)}>
            <View style={styles.viewDetailsButton}>
              <Text style={{fontWeight: '500'}}>
                {open ? 'View Less Details' : 'View More Details'}
              </Text>
              <Animated.Image
                source={IMAGES.arrowDown}
                resizeMode="contain"
                style={[
                  styles.arrowIcon,
                  {transform: [{rotate: arrowRotation}]},
                ]}
              />
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.buttonSectionRight}>
          <TouchableOpacity
            activeOpacity={SIZES.activeOpacity}
            onPress={() => {
              // Clipboard.setString(item.COUPAN_CODE);
              // Toast.show({
              //   type: 'success',
              //   text1: 'Coupon Copied Successfully',
              // });
              handleSharePress();
            }}
            style={styles.buttonStyle}>
            <View style={styles.shareButton}>
              <Image source={IMAGES.shareImage} style={styles.shareIcon} />
              <Text style={styles.textStyle}>Share Code</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <Animated.View
        style={[
          styles.expandableContent,
          {
            height: animatedHeight,
            opacity: animatedHeight.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 1],
            }),
          },
        ]}>
        <View
          style={styles.contentContainer}
          onLayout={e => {
            if (contentHeight.current === 0) {
              contentHeight.current = e.nativeEvent.layout.height;
              if (open) {
                animatedHeight.setValue(contentHeight.current);
              }
            }
          }}>
          <View style={styles.dashedView} />
          <View style={styles.termsContainer}>
            <Text style={styles.tacHeading}>Terms and Conditions</Text>
            <View>
              {terms.map((item, index) => (
                <Text
                  key={index}
                  style={styles.termItem}>{`\u2022 ${item}`}</Text>
              ))}
            </View>
          </View>

          <View style={styles.dashedView} />

          <View style={styles.detailsSection}>
            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                No. of orders generated from coupon:
              </Text>
              <Text style={styles.detailValue}>{item?.TOTCNT}</Text>
            </View>
            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>
                Total order amount generated :
              </Text>
              <Text style={styles.detailValue}>₹{item?.TOTAMT}</Text>
            </View>
            <View style={[styles.detailBox, styles.fullWidth]}>
              <Text style={styles.detailLabel}>
                Total Commission generated from coupon :
              </Text>
              <Text style={styles.detailValue}>₹{item?.TOTCOMM}</Text>
            </View>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: SIZES.radius,
    padding: SIZES.paddingX,
    borderWidth: 1,
    borderRadius: 20,
    borderColor: COLORS.dullBg,
    // marginBottom: SIZES.marginY,
  },
  code: {
    fontSize: 20,
    fontWeight: '500',
    color: COLORS.primaryText,
  },
  shortDetail: {
    color: COLORS.greenText,
    fontSize: 14,
    fontWeight: '400',
  },
  buttonSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonSectionLeft: {
    width: '65%',
    gap: 6,
  },
  buttonSectionRight: {
    width: '35%',
  },
  viewDetailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  arrowIcon: {
    width: 14,
    height: 14,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  shareIcon: {
    width: 14,
    height: 14,
  },
  buttonStyle: {
    backgroundColor: '#FF6C86',
    height: 40,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#a9102b',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,
    elevation: 5,
  },
  expandableContent: {
    overflow: 'hidden',
  },
  contentContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
  textStyle: {
    color: '#FFFFFF',
    fontFamily: FONTS.robotoLight,
  },
  expandableContent: {
    overflow: 'hidden',
  },
  termsContainer: {
    gap: 8,
  },
  termItem: {
    marginBottom: 4,
  },
  dashedView: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: COLORS.primaryText,
    marginVertical: 10,
  },
  tacHeading: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.primaryText,
  },
  detailsSection: {
    // flexDirection: 'row',
    gap: 10,
  },
  detailBox: {
    borderColor: COLORS.dullBg,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 10,
    justifyContent: 'space-between',
    flex: 1,
    flexDirection:'row',
    alignItems:'center',
    gap:10
  },
  detailLabel: {
    flex:1,    // marginRight: 4,
  },
  detailValue: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.primary,
  },
});
