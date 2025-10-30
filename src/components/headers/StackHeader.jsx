import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import Icon from 'react-native-vector-icons/Feather';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import IMAGES from '../../assets/images/images';
import SearchModal from '../modals/SearchModal';
import SCREENS from '../../navigator/screens';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import apis from '../../axios/apis';
import {useQuery} from '@tanstack/react-query';
import {useSelector} from 'react-redux';
const StackHeader = ({
  navigation,
  route,
  title,
  subTitle,
  search,
  wishlist,
  cart,
  onPressBack,
}) => {
  const handleGoBack = () => {
    if (onPressBack) {
      onPressBack();
    } else if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.replace("DrawerNavigator");
    }
  };
  const [searchVisible, setSearchVisible] = useState(false);
  const insets = useSafeAreaInsets();
  const {isGuestUser, authType} = useSelector(state => state.auth);

  const {data: cartData, isLoading: cartLoading} = useQuery({
    queryKey: ['cart'],
    queryFn: () => apis.getCart(),
    refetchOnMount: false,
    staleTime: 'infinity',
  });

  return (
    <View
      style={[
        styles.parentContainer,
        {paddingTop: SIZES.paddingX / 1.5 + insets.top},
      ]}>
      <View style={styles.backButtonContainer}>
        <TouchableOpacity
          activeOpacity={SIZES.activeOpacity}
          style={styles.backButton}
          onPress={handleGoBack}>
          <Icon name="chevron-left" color={COLORS.primary} size={30} />
        </TouchableOpacity>
        {title && (
          <View style={styles.textContainer}>
            <Text style={styles.title} numberOfLines={1}>
              {title.length ? title : route.name}
            </Text>
            {subTitle && <Text style={styles.subTitle}>{subTitle}</Text>}
          </View>
        )}
      </View>
      <View style={styles.iconContainer}>
        {search && (
          <TouchableOpacity onPress={() => setSearchVisible(true)}>
            <Image source={IMAGES.searchIcon} />
          </TouchableOpacity>
        )}
        {wishlist && !isGuestUser && (
          <TouchableOpacity
            onPress={() => navigation.navigate(SCREENS.wishlist)}>
            <Image source={IMAGES.likeIcon} />
          </TouchableOpacity>
        )}
        {cart && !isGuestUser && (
          <TouchableOpacity onPress={() => navigation.navigate(SCREENS.cart)}>
            <Image source={IMAGES.cartIcon} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {cartData?.data[0]?.result === 0 ? 0 : cartData?.data.length}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      </View>
      <SearchModal isVisible={searchVisible} setVisible={setSearchVisible} />
    </View>
  );
};

export default StackHeader;

const styles = StyleSheet.create({
  parentContainer: {
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.paddingX / 1.5,
    paddingVertical: SIZES.paddingX / 1.5,
    flexDirection: 'row',
  },

  backButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    flex: 1,
  },
  backButton: {
    width: 45,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.17,
    shadowRadius: 2.54,
    elevation: 3,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    color: '#343A40',
    fontFamily: FONTS.robotoLight,
  },
  subTitle: {
    fontSize: 13,
    fontFamily: FONTS.robotoLight,
    color: COLORS.dullText,
  },
  iconContainer: {
    flexDirection: 'row',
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
