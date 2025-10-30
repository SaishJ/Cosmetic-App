import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import React, {useState, useLayoutEffect} from 'react';
import IMAGES from '../../assets/images/images';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import SCREENS from '../../navigator/screens';
import SearchModal from '../modals/SearchModal';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useSelector} from 'react-redux';
import {useQuery} from '@tanstack/react-query';
import apis from '../../axios/apis';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DarkAppHeader = ({navigation, route, options, hideSearch}) => {
  const [searchVisible, setSearchVisible] = useState(false);
  const {isGuestUser} = useSelector(state => state.auth);
  const insets = useSafeAreaInsets();

  const {data: cartData, isLoading: cartLoading} = useQuery({
    queryKey: ['cart'],
    queryFn: () => apis.getCart(),
    refetchOnMount: false,
    staleTime: 'infinity',
  });

  return (
    <View style={[styles.parentConainer, {paddingTop: 30 + insets.top}]}>
      <View style={styles.leftContainer}>
        <TouchableOpacity
          activeOpacity={SIZES.activeOpacity}
          onPress={() => navigation.openDrawer()}>
          <Image source={IMAGES.drawerIcon} />
        </TouchableOpacity>
        <Image source={IMAGES.onlyShills} />
      </View>
      <View style={styles.rightContainer}>
        <TouchableOpacity onPress={() => setSearchVisible(true)}>
          <Image source={IMAGES.searchIcon} />
        </TouchableOpacity>

        {!isGuestUser && (
          <TouchableOpacity
            onPress={() => navigation.navigate(SCREENS.wishlist)}>
            <Image source={IMAGES.likeIcon} />
          </TouchableOpacity>
        )}
        {!isGuestUser && (
          <TouchableOpacity onPress={() => navigation.navigate(SCREENS.cart)}>
            <Image source={IMAGES.cartIcon} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {cartData?.data[0]?.result === 0 ? 0 : cartData?.data.length}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        {/* <TouchableOpacity>
          <Image source={IMAGES.bellIcon} />
        </TouchableOpacity> */}
      </View>
      <SearchModal isVisible={searchVisible} setVisible={setSearchVisible} />
    </View>
  );
};

export default DarkAppHeader;

const styles = StyleSheet.create({
  parentConainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: SIZES.paddingX,
    paddingVertical: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,
    elevation: 5,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  leftContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  rightContainer: {
    flexDirection: 'row',
    gap: 5,
  },
  badge: {
    backgroundColor: COLORS.primary,
    minWidth: 18,
    minHeight: 18,
    position: 'absolute',
    right: 0,
    borderRadius: 10,
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    textAlign: 'center',
    fontFamily: FONTS.robotoLight,
    color: 'white',
    textAlignVertical: 'center',
    fontSize: 10,
  },
});
