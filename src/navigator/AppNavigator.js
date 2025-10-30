import React, {useLayoutEffect} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import B2BDrawerNavigator from './DrawerNavigator';
import SCREENS from './screens';
import SubCategory from '../screens/subCategory/SubCategory';
import StackHeader from '../components/headers/StackHeader';
import PLPScreen from '../screens/product/PLPScreen';
import PDPScreen from '../screens/product/PDPScreen';
import SelectShade from '../screens/product/SelectShade';
import Cart from '../screens/cart/Cart';
import Checkout from '../screens/cart/Checkout';
import OrderDetails from '../screens/orders/OrderDetails';
import PersonalDetails from '../screens/profile/PersonalDetails';
import BusinessDetails from '../screens/profile/BusinessDetails';
import SavedAddress from '../screens/profile/SavedAddress';
import AddAddress from '../screens/profile/AddAddress';
import Search from '../screens/search/Search';
import Filter from '../screens/shared/Filter';
import WishList from '../screens/wishlist/WishList';
import UpdateSuccess from '../screens/profile/UpdateSuccess';
import VerifyUpdate from '../screens/profile/VerifyUpdate';
import SharedPlp from '../screens/shared/SharedPlp';
import Reviews from '../screens/product/Reviews';
import PaymentScreen from '../screens/cart/PaymentScreen';
import TrackOrder from '../screens/orders/TrackOrder';
import PayCheck from '../screens/cart/PayCheck';
import {Linking} from 'react-native';
import {OneSignal} from 'react-native-onesignal';

const AppNavigator = () => {
  const Stack = createStackNavigator();

  useLayoutEffect(() => {
    // Method for listening for notification clicks
    OneSignal.Notifications.addEventListener('click', event => {
      console.log('OneSignal: notification clicked:', event);
      if (event?.notification?.launchURL && Platform.OS === 'ios') {
        Linking.openURL(event?.notification?.launchURL);
      }
    });
    return () => {};
  }, []);

  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      //  initialRouteName={SCREENS.payCheck}
    >
      <Stack.Screen name={'DrawerNavigator'} component={B2BDrawerNavigator} />
      <Stack.Screen
        name={SCREENS.subCategory}
        component={SubCategory}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader
              {...{navigation, route, options}}
              title
              cart
              wishlist
              search
            />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.productListing}
        component={PLPScreen}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader
              {...{navigation, route, options}}
              title
              cart
              wishlist
              search
            />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.productDetail}
        component={PDPScreen}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader
              {...{navigation, route, options}}
              title
              cart
              wishlist
              search
            />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.selectShade}
        component={SelectShade}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader
              {...{navigation, route, options}}
              title
              cart
              wishlist
              search
            />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.cart}
        component={Cart}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader
              {...{navigation, route, options}}
              title
              cart
              wishlist
              search
            />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.checkout}
        component={Checkout}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.paymentScreen}
        component={PaymentScreen}
        options={{
          gestureEnabled: false,
          headerShown: true,
        }}
      />
      <Stack.Screen
        name={SCREENS.payCheck}
        component={PayCheck}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={SCREENS.orderDetails}
        component={OrderDetails}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.trackOrder}
        component={TrackOrder}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.personalDetails}
        component={PersonalDetails}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.businessDetails}
        component={BusinessDetails}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.savedAddress}
        component={SavedAddress}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.addNewAddress}
        component={AddAddress}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.editAddress}
        component={AddAddress}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.search}
        component={Search}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader
              {...{navigation, route, options}}
              title
              cart
              wishlist
              search
            />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.filter}
        component={Filter}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.wishlist}
        component={WishList}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.updateSuccess}
        component={UpdateSuccess}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={SCREENS.verifyUpdateOtp}
        component={VerifyUpdate}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.hotSelling}
        component={SharedPlp}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.newArrival}
        component={SharedPlp}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.featured}
        component={SharedPlp}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.bestDeals}
        component={SharedPlp}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.lastViewed}
        component={SharedPlp}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Stack.Screen
        name={SCREENS.allReviews}
        component={Reviews}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
