import {BackHandler, KeyboardAvoidingView, View, Platform} from 'react-native';
import React, {useEffect, useState} from 'react';
import {WebView} from 'react-native-webview';
import AlertModal from '../../components/modals/AlertModal';
import CustomLoader from '../../components/CustomLoader';
import StackHeader from '../../components/headers/StackHeader';
import SCREENS from '../../navigator/screens';
import apis from '../../axios/apis';

const PaymentScreen = ({route, navigation}) => {
  const [alertVisible, setAlertVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentUrl, setCurrentUrl] = useState(null);
  const {pgUrl, orderId} = route.params;
  const os = Platform.OS;

  const handleBackPress = () => {
    setAlertVisible(true);
    return true;
  };

  const handlePaymentCancle = () => {
    setAlertVisible(false);
    if (currentUrl === pgUrl) {
      const {data} = apis.cancelOrder(orderId);
    }
    navigation.goBack();
  };

  const handleUrlStateChange = props => {
    const {url} = props;
    setCurrentUrl(url);
  };

  useEffect(() => {
    if (
      currentUrl ===
        `https://shillsprofessional.com/payment/redirect/${orderId}` ||
      currentUrl === `https://shills-dev.com/payment/redirect/${orderId}`
    ) {
      return navigation.replace(SCREENS.payCheck, {currentUrl, orderId});
    }
  }, [currentUrl]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackPress,
    );

    navigation.setOptions({
      header: () => <StackHeader onPressBack={handleBackPress} />,
    });

    return () => {
      backHandler.remove();
    };
  }, []);

  return (
    <KeyboardAvoidingView
      behavior={os === 'android' ? 'height' : 'padding'}
      style={{flexGrow: 1}}>
      {isLoading && (
        <View
          style={{
            position: 'absolute',
            alignSelf: 'center',
            justifyContent: 'center',
            height: '100%',
          }}>
          <CustomLoader />
        </View>
      )}
      <View style={{flex: 1, display: isLoading ? 'none' : 'flex'}}>
        <WebView
          source={{uri: `https://shillsprofessional.com/payment_web_view/${encodeURIComponent(pgUrl)}`}}
          style={{flex: 1}}
          onLoadStart={() => setIsLoading(true)}
          onLoadEnd={() => setIsLoading(false)}
          onNavigationStateChange={handleUrlStateChange}
          javaScriptEnabled={true}
        />
      </View>
      <AlertModal
        isOpen={alertVisible}
        handleClose={() => setAlertVisible(false)}
        handleDelete={handlePaymentCancle}
        content={'Are you sure you want to cancel the payment'}
      />
    </KeyboardAvoidingView>
  );
};

export default PaymentScreen;

// https://mercury-uat.phonepe.com/transact/simulator?token=KBuYzmT7AbsQoN93h854TDv
