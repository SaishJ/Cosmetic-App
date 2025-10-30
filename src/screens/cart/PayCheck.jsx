import {View, Text, StyleSheet, BackHandler} from 'react-native';
import React, {useEffect, useState} from 'react';
import CountDown from 'react-native-countdown-component';
import {CountdownCircleTimer} from 'react-native-countdown-circle-timer';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import apis from '../../axios/apis';
import BackgroundTimer from 'react-native-background-timer';
import Toast from 'react-native-toast-message';
import SCREENS from '../../navigator/screens';
import {useQueryClient} from '@tanstack/react-query';

const PayCheck = ({navigation, route}) => {
  const {orderId} = route?.params;
  const queryClient = useQueryClient();

  const handleBackPress = () => {
    return true;
  };

  const stopBackHandler = () => {
    BackgroundTimer.stopBackgroundTimer();
  };

  const fetchPaymentStatus = async count => {
    try {
      const payDetails = await apis.checkStatus(orderId);
      const response = JSON.parse(payDetails?.data[0]?.message)?.message;
      console.log(JSON.parse(response)?.data?.state);
      switch (JSON.parse(response)?.data?.state) {
        case 'PENDING':
          if (count < 5) {
            stopBackHandler();
            Toast.show({
              type: 'info',
              text1:
                'Unable to fetch transaction state, please try again after some time',
              visibilityTime: 5000,
            });
            queryClient.invalidateQueries({queryKey: ['orders']});
            navigation.replace(SCREENS.orderDetails, {
              orderType: 'Pending',
              billNo: orderId,
              shouldCheckPayment: false,
            });
          }
          break;
        case 'COMPLETED':
          stopBackHandler();
          queryClient.invalidateQueries({queryKey: ['orders']});
          queryClient.invalidateQueries({queryKey: ['cart']});
          Toast.show({
            type: 'success',
            text1: 'Payment successfull',
            visibilityTime: 5000,
          });
          navigation.replace(SCREENS.orderDetails, {
            orderType: 'Pending',
            billNo: orderId,
          });
          break;
        case 'FAILED':
          stopBackHandler();
          console.log('payment failed');
          queryClient.invalidateQueries({queryKey: ['orders']});
          Toast.show({
            type: 'error',
            text1: 'Payment failed',
            visibilityTime: 5000,
          });
          navigation.goBack();
          break;
        default:
          console.log('entered into default');
          break;
      }
    } catch (error) {
      console.log(error, 'error while checking payment');
    }
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackPress,
    );

    let count = 60;
    BackgroundTimer.runBackgroundTimer(() => {
      count = count - 5;
      console.log(count);
      fetchPaymentStatus(count);
    }, 5000);

    return () => {
      backHandler.remove();
      BackgroundTimer.stopBackgroundTimer();
    };
  }, []);

  return (
    <View style={styles.parentContainer}>
      <CountdownCircleTimer
        isPlaying
        duration={60}
        colors={['#004777', '#F7B801', '#A30000', '#A30000', '#A30000']}
        onComplete={() => {
          return {shouldRepeat: false, delay: 1.5};
        }}
        colorsTime={[60, 45, 30, 15, 0]}>
        {({remainingTime}) => (
          <Text style={styles.timeText}>{remainingTime}</Text>
        )}
      </CountdownCircleTimer>
      <Text style={styles.titleText}>
        Please wait while we check your payment status. Do not press back or
        close the app
      </Text>
    </View>
  );
};

export default PayCheck;

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SIZES.paddingX,
    gap: 10,
  },
  timeText: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 40,
  },
  titleText: {
    fontSize: 18,
    lineHeight: 25,
    fontFamily: FONTS.robotoLight,
    textAlign: 'center',
    color: COLORS.dullText,
  },
});
