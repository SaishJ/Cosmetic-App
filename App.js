import React, {useEffect} from 'react';
import Navigation from './src/navigator/Navigation';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {store} from './src/redux/store';
import {Provider} from 'react-redux';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {
  DefaultTheme as DefaultPaperTheme,
  Provider as PaperProvider,
} from 'react-native-paper';
import {COLORS} from './src/theme/theme';
import {Text, TextInput, StatusBar} from 'react-native';
import Toast from 'react-native-toast-message';
import ErrorToast from './src/components/toast/ErrorToast';
import SuccessToast from './src/components/toast/SuccessToast';
import InfoToast from './src/components/toast/InfoToast';
import NetworkLogger from './src/components/NetworkLogger';
import {startNetworkLogging} from 'react-native-network-logger';
import {
  SafeAreaInsetsContext,
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import {LogLevel, OneSignal} from 'react-native-onesignal';
import {linking} from './src/utils/linkingUtil';

const NavTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#FFFFFF',
  },
};

const paperTheme = {
  ...DefaultPaperTheme,
  roundness: 2,
  colors: {
    ...DefaultPaperTheme.colors,
    primary: COLORS.primary,
    accent: '#FFFFFF',
  },
};

if (Text.defaultProps == null) {
  Text.defaultProps = {};
  Text.defaultProps.allowFontScaling = false;
}

if (TextInput.defaultProps == null) {
  TextInput.defaultProps = {};
  TextInput.defaultProps.allowFontScaling = false;
}

const queryClient = new QueryClient();
startNetworkLogging();

const toastConfig = {
  success: props => <SuccessToast props={props} />,
  error: props => <ErrorToast props={props} />,
  info: props => <InfoToast props={props} />,
};

const App = () => {
  useEffect(() => {
    OneSignal.Debug.setLogLevel(LogLevel.Verbose);

    OneSignal.initialize('6e8f0c8c-7166-4a9f-8adf-9996a1795022');

    OneSignal.Notifications.requestPermission(true);

    // OneSignal.Notifications.addEventListener('click', event => {
    //   console.log('OneSignal: notification clicked:', event);
    // });
  }, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={NavTheme} linking={linking}>
        <QueryClientProvider client={queryClient}>
          <Provider store={store}>
            <PaperProvider theme={paperTheme}>
              <Navigation />
              {/* {__DEV__ && <NetworkLogger />} */}
            </PaperProvider>
          </Provider>
          <SafeAreaInsetsContext.Consumer>
            {insets => (
              <Toast
                position="top"
                topOffset={20 + insets.top}
                visibilityTime={2000}
                config={toastConfig}
              />
            )}
          </SafeAreaInsetsContext.Consumer>
        </QueryClientProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;
