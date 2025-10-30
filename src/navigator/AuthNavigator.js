import {StatusBar} from 'react-native';
import React from 'react';
import Login from '../screens/auth/Login';
import {createStackNavigator} from '@react-navigation/stack';
import SCREENS from './screens';
import CreateAccount from '../screens/auth/CreateAccount';
import StackHeader from '../components/headers/StackHeader';
import VerifyOtp from '../screens/auth/VerifyOtp';
import VerificationSuccess from '../screens/auth/VerificationSuccess';
import RegistrationSuccess from '../screens/auth/RegistrationSuccess';
import BusinessDetails from '../screens/auth/AddBusinessDetails';

const Stack = createStackNavigator();

const AuthNavigator = () => {
  return (
    <>
      <Stack.Navigator
        screenOptions={{headerShown: false}}
        initialRouteName={SCREENS.login}>
        <Stack.Screen
          name={SCREENS.login}
          component={Login}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={SCREENS.createAccount}
          component={CreateAccount}
          options={{
            headerShown: true,
            header: ({navigation, route, options}) => (
              <StackHeader {...{navigation, route, options}} title />
            ),
          }}
        />
        <Stack.Screen
          name={SCREENS.verifyOtp}
          component={VerifyOtp}
          options={{
            headerShown: false,
            gestureEnabled: false,
            header: ({navigation, route, options}) => (
              <StackHeader {...{navigation, route, options}} />
            ),
          }}
        />
        <Stack.Screen
          name={SCREENS.verificationSuccess}
          component={VerificationSuccess}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name={SCREENS.registrationSuccess}
          component={RegistrationSuccess}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name={SCREENS.addBusinessDetailsScreen}
          component={BusinessDetails}
          options={{
            headerShown: true,
            header: ({navigation, route, options}) => (
              <StackHeader {...{navigation, route, options}} title />
            ),
          }}
        />
      </Stack.Navigator>
      <StatusBar backgroundColor={'white'} barStyle={'dark-content'} />
    </>
  );
};

export default AuthNavigator;
