import {View, Text, Image, Platform} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import SCREENS from './screens';
import Home from '../screens/home/Home';
import Category from '../screens/category/Category';
import Offers from '../screens/offers/Offers';
import MyOrders from '../screens/orders/MyOrders';
import {COLORS, FONTS} from '../theme/theme';
import IMAGES from '../assets/images/images';
import {useSelector} from 'react-redux';
import HomeRevamp from '../screens/homerevamp/HomeRevamp';

const Tab = createBottomTabNavigator();
const OS = Platform.OS;

const B2BBottomTabNavigator = () => {
  const {authType, screenName} = useSelector(state => state.auth);

  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: '#CFCFCF',
        tabBarLabelPosition: 'below-icon',
        tabBarStyle: {
          // position: 'absolute',
          // alignItems: 'center',
          // backgroundColor: '#FFFFFF',s
          height: OS === 'android' ? 75 : 90,
          paddingTop: 10,
          paddingBottom: OS === 'android' ? 15 : 25,
          borderTopLeftRadius: route.name == SCREENS.home ? 0 : 30,
          borderTopRightRadius: route.name == SCREENS.home ? 0 : 30,
          backgroundColor: route.name == SCREENS.home ? '#000000' : '#FFFFFF',
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontFamily: FONTS.robotoLight,
        },
        tabBarHideOnKeyboard: true,
      })}
      initialRouteName={authType === '1' ? SCREENS.categories : SCREENS.home}>
      {authType !== '1' && (
        <Tab.Screen
          name={SCREENS.home}
          component={HomeRevamp}
          options={{
            tabBarLabel: SCREENS.home,
            tabBarIcon: ({color, focused}) => (
              <Image
                source={focused ? IMAGES.homeActive : IMAGES.homeInActive}
              />
            ),
          }}
        />
      )}
      <Tab.Screen
        name={SCREENS.categories}
        component={Category}
        options={{
          tabBarLabel: SCREENS.categories,
          tabBarIcon: ({color, focused}) => (
            <Image
              source={focused ? IMAGES.categoryActive : IMAGES.categoryInactive}
            />
          ),
        }}
      />
      {authType !== '1' && (
        <Tab.Screen
          name={SCREENS.offers}
          component={Offers}
          options={{
            tabBarLabel: SCREENS.offers,
            tabBarIcon: ({color, focused}) => (
              <Image
                source={focused ? IMAGES.offersActive : IMAGES.offersInactive}
              />
            ),
          }}
        />
      )}
      <Tab.Screen
        name={SCREENS.myOrdersScreen}
        component={MyOrders}
        options={{
          tabBarLabel: SCREENS.myOrdersScreen,
          tabBarIcon: ({color, focused}) => (
            <Image
              source={focused ? IMAGES.ordersActive : IMAGES.ordersInactive}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default B2BBottomTabNavigator;
