import {View, Text} from 'react-native';
import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import SCREENS from './screens';
import MyAccount from '../screens/drawer/MyAccount';
import MyOrders from '../screens/orders/MyOrders';
import TermsCondition from '../screens/drawer/Terms&Condition';
import PrivacyPolicy from '../screens/drawer/PrivacyPolicy';
import AboutUs from '../screens/drawer/AboutUs';
import ContactUs from '../screens/drawer/ContactUs';
import AppHeader from '../components/headers/AppHeader';
import CustomDrawer from '../components/headers/drawers/CustomDrawer';
import B2BBottomTabNavigator from './BottomTabNavigator';
import StackHeader from '../components/headers/StackHeader';
import WishList from '../screens/wishlist/WishList';
import Category from '../screens/category/Category';
import apis from '../axios/apis';
import {useQuery} from '@tanstack/react-query';
import MyAffiliates from '../screens/affiliates/MyAffiliates';
import {useSelector} from 'react-redux';

const B2BDrawerNavigator = () => {
  const Drawer = createDrawerNavigator();

  const {isInfluencer} = useSelector(state => state.auth);

  const {data: wishlist} = useQuery({
    queryKey: ['wishlist'],
    queryFn: () => apis.getWishlist(),
  });

  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawer {...props} />}
      screenOptions={{headerShown: false}}>
      <Drawer.Screen
        name={'BottomTab'}
        component={B2BBottomTabNavigator}
        options={{
          drawerItemStyle: {
            display: 'none',
          },
          headerShown: true,
          header: ({navigation, route, options}) => {
            return <AppHeader {...{navigation, route, options}} title />;
          },
        }}
      />
      <Drawer.Screen
        name={SCREENS.myAccountScreen}
        component={MyAccount}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title={'Profile'} />
          ),
        }}
      />
      {isInfluencer && (
        <Drawer.Screen
          name={SCREENS.myAffiliates}
          component={MyAffiliates}
          options={{
            headerShown: true,
            header: ({navigation, route, options}) => (
              <StackHeader {...{navigation, route, options}} title />
            ),
          }}
        />
      )}
      <Drawer.Screen
        name={SCREENS.shopByCategoryScreen}
        component={Category}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Drawer.Screen
        name={SCREENS.myOrdersScreen}
        component={MyOrders}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Drawer.Screen
        name={SCREENS.myWishlist}
        component={WishList}
        options={{
          headerShown: true,
          drawerItemStyle: {
            display: 'none',
          },
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Drawer.Screen
        name={SCREENS.termsAndConditonScreen}
        component={TermsCondition}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Drawer.Screen
        name={SCREENS.privacyPolicyScreen}
        component={PrivacyPolicy}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Drawer.Screen
        name={SCREENS.aboutUsScreen}
        component={AboutUs}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
      <Drawer.Screen
        name={SCREENS.contacyUs}
        component={ContactUs}
        options={{
          headerShown: true,
          header: ({navigation, route, options}) => (
            <StackHeader {...{navigation, route, options}} title />
          ),
        }}
      />
    </Drawer.Navigator>
  );
};

export default B2BDrawerNavigator;
