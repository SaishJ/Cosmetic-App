import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  StatusBar,
} from 'react-native';
import React, {useEffect, useState} from 'react';

import {COLORS, FONTS, SIZES} from '../../../theme/theme';
import Icons from 'react-native-vector-icons/MaterialIcons';
import IMAGES from '../../../assets/images/images';
import SCREENS from '../../../navigator/screens';
import {Divider} from 'react-native-paper';
import ContainedButton from '../../buttons/ContainedButton';
import {useDispatch, useSelector} from 'react-redux';
import {
  logout,
} from '../../../redux/authSlice';
import {useQuery} from '@tanstack/react-query';
import apis from '../../../axios/apis';

const CustomDrawer = props => {
  const [userImage, setUserImage] = useState(IMAGES.profileIcon);
  const {isGuestUser} = useSelector(state => state.auth);

  const navigateToScreen = routeName => () => {
    if (routeName == 'BottomTab') {
      return  props.navigation.navigate(SCREENS.home);
    }
    props.navigation.navigate(routeName);
  };

  const {data: userData} = useQuery({
    queryKey: ['userDetails'],
    queryFn: () => apis.getUserDetails(),
  });

  const dispatch = useDispatch();

  useEffect(() => {
    if (userData) {
      setUserImage({uri: userData?.data[0].USERIMG + '?' + new Date()});
    }
  }, [userData]);

  const handleLogout = async () => {
    dispatch(logout());
  };

  const renderDrawerItem = ({item, index}) => {
    // Conditionally render the "Home" item based on the route name
    if (isGuestUser && (index == 1 || index == 3 || index == 4)) {
      return null; // Exclude the "Home" item from rendering
    }

    return (
      <TouchableOpacity
        onPress={navigateToScreen(item.name)}
        style={styles.drawerItem}>
        {/* backgroundColor: focused ? COLORS.primaryLight : COLORS.transparent, */}
        <Text style={styles.drawerItemText}>
          {item.name == 'BottomTab' ? 'Home' : item.name}
        </Text>
        <Icons name="arrow-forward-ios" size={15} />
      </TouchableOpacity>
    );
  };

  const FooterComponent = ({handleLogout}) => {
    return (
      <View style={styles.footer}>
        <ContainedButton
          title={isGuestUser ? 'Log In' : 'LOGOUT'}
          additionalBtnStyles={{width: '50%'}}
          onPress={handleLogout}
        />
        <Text style={styles.footerText}>
          No cancel | No return | No refund | No exchange
        </Text>
      </View>
    );
  };
  return (
    <SafeAreaView style={styles.parentConatiner}>
      <StatusBar backgroundColor={'white'} barStyle={'dark-content'} />
      {!isGuestUser && (
        <View style={styles.profileImageConatiner}>
          <TouchableOpacity
            style={styles.cancleBtn}
            onPress={() => props.navigation.closeDrawer()}>
            <Icons name="clear" size={25} />
          </TouchableOpacity>
          <View style={styles.profileImage}>
            <Image
              style={styles.image}
              source={userImage}
              resizeMode="cover"
              onError={() => {
                setUserImage(IMAGES.profileIcon);
              }}
            />
            <View style={styles.textContainer}>
              <Text style={styles.name} numberOfLines={1}>
                {userData?.data[0]?.USERNAME}
              </Text>
              <Text style={styles.email} numberOfLines={1}>
                {userData?.data[0]?.EMAIL}
              </Text>
            </View>
          </View>
        </View>
      )}
      <View style={styles.drawerView}>
        <FlatList
          data={props.state.routes}
          showsVerticalScrollIndicator={false}
          style={{flex: 1}}
          renderItem={renderDrawerItem}
          keyExtractor={item => item.key.toString()}
          ItemSeparatorComponent={({leadingItem}) =>
            // Render the Divider only if the item is not the first one
            {
              return <Divider style={{backgroundColor: '#858D97'}} />;
            }
          }
        />
        <FooterComponent handleLogout={handleLogout} />
      </View>
    </SafeAreaView>
  );
};

export default CustomDrawer;

const styles = StyleSheet.create({
  parentConatiner: {
    flex: 1,
  },
  profileImageConatiner: {
    paddingVertical: 40,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.21,
    shadowRadius: 7.68,
    elevation: 10,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  profileImage: {
    flexDirection: 'row',
    marginHorizontal: SIZES.marginX,
    overflow: 'hidden',
    flex: 1,
    gap: 10,
  },
  cancleBtn: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  image: {
    height: 60,
    width: 60,
    borderRadius: 100,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 17,
  },
  email: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.dullText,
    fontSize: 12,
  },
  drawerView: {
    flex: 1,
    justifyContent: 'space-between',
  },
  drawerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.paddingX,
    paddingVertical: 20,
  },
  drawerItemText: {
    fontFamily: FONTS.robotoLight,
  },
  footer: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 13,
    marginVertical: 10,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 12,
    color: COLORS.dullText,
  },
});
