import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import React, {useEffect, useState} from 'react';
import Modal from 'react-native-modal';
import IMAGES from '../../assets/images/images';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import Icon from 'react-native-vector-icons/Feather';
import SearchInput from '../inputs/SearchInput';
import SCREENS from '../../navigator/screens';
import {useNavigation} from '@react-navigation/native';
import {useQuery} from '@tanstack/react-query';
import apis from '../../axios/apis';
import CustomLoader from '../CustomLoader';
import NoDataAvl from '../NoDataAvl';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

const suggestionArray = [
  {
    id: 1,
    title: 'Makeup',
    catId: '186',
  },
  {
    id: 2,
    title: 'Appliances',
    catId: '177',
  },
  {
    id: 3,
    title: 'Skin Care',
    catId: '188',
  },
  {
    id: 4,
    title: 'Eye Lashes',
    catId: '182',
  },
];

const SearchModal = ({isVisible, setVisible, activeScreen}) => {
  const [searchText, setSearchText] = useState('');
  const insets = useSafeAreaInsets();

  const navigation = useNavigation();

  const handleSuggestionPress = item => {
    setVisible(false);
    navigation.navigate(SCREENS.subCategory, {
      catName: item.title,
      catId: item?.catId,
    });
    setSearchText('');
  };

  const handleEditingEnd = () => {
    if (!searchText.trim().length) {
      return;
    }
    if (!isVisible) return;
    setVisible(false);
    navigation.navigate(SCREENS.search, {searchText});
    setSearchText('');
  };

  const handleSearchPress = item => {
    setVisible(false);
    navigation.navigate(SCREENS.search, {searchText: item?.PRD_NAME});
    setSearchText('');
  };

  const {data: searchData, isLoading: searchLoading} = useQuery({
    queryKey: ['search', searchText],
    queryFn: () => apis.search(1, 5, searchText),
    enabled: searchText?.trim()?.length ? true : false,
  });

  return (
    <Modal
      isVisible={isVisible}
      style={{margin: 0, justifyContent: 'flex-end'}}
      // animationInTiming={500}
      // animationOutTiming={500}
      animationIn={'slideInDown'}
      animationOut={'slideOutUp'}
      hideModalContentWhileAnimating={true}
      useNativeDriver={true}
      onBackdropPress={() => {
        setVisible(false);
      }}
      onBackButtonPress={() => setVisible(false)}>
      <View style={[styles.parentContainer]}>
        <View
          style={[
            styles.childContainer,
            {
              paddingTop: insets.top,
              backgroundColor:
                activeScreen == SCREENS.home ? '#000000' : '#FFFFFF',
            },
          ]}>
          <View style={styles.searchContainer}>
            <TouchableOpacity
              activeOpacity={SIZES.activeOpacity}
              style={styles.backButton}
              onPress={() => setVisible(false)}>
              <Icon name="chevron-left" color={COLORS.primary} size={30} />
            </TouchableOpacity>
            <SearchInput
              placeholder={'Search for products'}
              additionalStyles={{height: 45}}
              value={searchText}
              setValue={setSearchText}
              onEndEditing={handleEditingEnd}
            />
          </View>
          {searchLoading ? (
            <CustomLoader />
          ) : searchText?.trim()?.length ? (
            <View style={styles.resultContainer}>
              {searchData?.data[0]?.result !== 0 ? (
                searchData?.data?.map(item => (
                  <TouchableOpacity
                    style={styles.suggestions}
                    activeOpacity={SIZES.activeOpacity}
                    onPress={() => {
                      handleSearchPress(item);
                    }}>
                    <Text style={styles.titleText}>{item.PRD_NAME}</Text>
                    <Icon name="arrow-right" color={COLORS.primary} size={25} />
                  </TouchableOpacity>
                ))
              ) : (
                <Text style={styles.noDataText}>No Data Found</Text>
              )}
            </View>
          ) : (
            <View style={styles.suggestionContainer}>
              <Text
                style={[
                  styles.suggestionText,
                  {color: activeScreen == SCREENS.home ? '#FFFFFF' : '#000000'},
                ]}>
                Suggested Searches
              </Text>
              {suggestionArray.map(item => (
                <TouchableOpacity
                  style={styles.suggestions}
                  activeOpacity={SIZES.activeOpacity}
                  onPress={() => handleSuggestionPress(item)}>
                  <Text
                    style={[
                      styles.titleText,
                      {
                        color:
                          activeScreen == SCREENS.home ? '#FFFFFF' : '#000000',
                      },
                    ]}>
                    {item.title}
                  </Text>
                  <Icon
                    name="chevron-right"
                    color={
                      activeScreen == SCREENS.home ? '#FFFFFF' : COLORS.dullText
                    }
                    size={25}
                  />
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

export default SearchModal;

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
  },
  childContainer: {
    minHeight: 200,
    backgroundColor: '#FFFFFF',
  },
  searchContainer: {
    padding: SIZES.paddingX,
    flexDirection: 'row',
    gap: 20,
    marginBottom: 20,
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
  suggestionContainer: {},
  suggestions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderTopWidth: 1,
    borderColor: '#F8F7FA',
    paddingHorizontal: SIZES.paddingX,
  },
  suggestionText: {
    paddingHorizontal: SIZES.paddingX,
    fontFamily: FONTS.robotoMedium,
    marginBottom: 25,
    textTransform: 'uppercase',
  },
  titleText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 17,
  },
  resultContainer: {
    // paddingHorizontal: SIZES.paddingX,
  },
  noDataText: {
    textAlign: 'center',
    fontFamily: FONTS.robotoMedium,
    fontSize: 22,
  },
});
