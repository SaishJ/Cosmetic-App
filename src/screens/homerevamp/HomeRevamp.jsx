import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  ImageBackground,
  Dimensions,
  TouchableOpacity,
  Pressable,
  Animated,
  RefreshControl,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import HomeCategoryCard from '../../components/cards/HomeCategoryCard';
import ProductCard from '../../components/cards/ProductCard';
import HomeSuggestionCard from '../../components/cards/HomeSuggestionCard';
import SCREENS from '../../navigator/screens';
import apis from '../../axios/apis';
import {useQuery} from '@tanstack/react-query';
import {useFocusEffect} from '@react-navigation/native';
import IMAGES from '../../assets/images/images';
import CustomLoader from '../../components/CustomLoader';
import {ExpandingDot} from 'react-native-animated-pagination-dots';
import {priceList} from '../../constants/constans';
import {shuffleArray} from '../../utils/utils';
import ViewAllButton from '../../components/buttons/ViewAllButton';
import Featured from './Featured';
import HomeProductCard from '../../components/cards/HomeProductCard';
import CircularTime from '../../components/CircularTime';
import {useDispatch, useSelector} from 'react-redux';
import {setScreenName} from '../../redux/authSlice';

const windowWidth = Dimensions.get('window').width;

const HomeRevamp = ({navigation}) => {
  const scrollX = React.useRef(new Animated.Value(0)).current;
  const [refreshing, setRefreshing] = useState(false);
  const [selectedSubCats, setSelectedSubCats] = useState([]);
  const {showDeal} = useSelector(state => state.auth);

  const {
    data: banner1,
    isLoading: banner1Loading,
    refetch: refetchBanner1,
  } = useQuery({
    queryKey: ['banner1'],
    queryFn: () => apis.getHomeBanner1(),
  });

  const {
    data: hotSelling,
    isLoading: hotSellingLoading,
    refetch: refetchHotSelling,
  } = useQuery({
    queryKey: ['hotSelling'],
    queryFn: () =>
      apis.getHotSelling({
        sortBy: 'prd_code',
        page: 1,
        rows: 6,
        type: 1,
      }),
  });

  const {
    data: nailArt,
    isLoading: nailArtLoading,
    refetch: refetchNailArt,
  } = useQuery({
    queryKey: ['nailArt'],
    queryFn: async () =>
      apis.getAllProducts({
        subCatId: '212',
        sortBy: 'prd_code',
        page: 1,
        rows: 30,
        priceLow: 1,
        priceHigh: 12600,
      }),
  });

  const {
    data: makeUp,
    isLoading: makeUpLoading,
    refetch: refetchMakeup,
  } = useQuery({
    queryKey: ['makeUp'],
    queryFn: async () =>
      apis.getAllProducts({
        subCatId: '210',
        sortBy: 'prd_code',
        page: 1,
        rows: 30,
        priceLow: 1,
        priceHigh: 12600,
      }),
  });

  const {
    data: hairCare,
    isLoading: hairCareLoading,
    refetch: refetchHairCare,
  } = useQuery({
    queryKey: ['hairCare'],
    queryFn: async () =>
      apis.getAllProducts({
        subCatId: '198',
        sortBy: 'prd_code',
        page: 1,
        rows: 30,
        priceLow: 1,
        priceHigh: 12600,
      }),
  });

  const {
    data: newArrival,
    isLoading: newArrivalLoading,
    refetch: refetchNewArrival,
  } = useQuery({
    queryKey: ['newArrival'],
    queryFn: async () => apis.newArrival(),
    refetchOnWindowFocus: false,
  });

  const {
    data: deals,
    isLoading: isDealsLoading,
    refetch: refetchDeals,
  } = useQuery({
    queryKey: ['deals'],
    queryFn: () => apis.getOffersOnProducts(1, 5, '', '', ''),
  });

  const {
    data: allSubCats,
    isLoading: allSubCatsLoading,
    refetch: refetchSubCats,
  } = useQuery({
    queryKey: ['allSubCats'],
    queryFn: () => apis.getAllSubCategories(),
  });

  const {
    data: spotLight,
    isLoading: spotlightLoading,
    refetch: refetchSpotLight,
  } = useQuery({
    queryKey: ['spotlight'],
    queryFn: async () => apis.spotlight(),
  });

  const handleBannerPress = banner => {
    try {
      switch (banner?.BANNER_TYPE) {
        case '1': // 1 means product , need to redirect it ot pdp
          navigation.navigate(SCREENS.productDetail, {
            prdId: banner?.ID,
          });
          break;
        case '2': // 2 means banner is of cat , need to redirect it to subcat
          navigation.navigate(SCREENS.subCategory, {
            catName: banner?.NAME,
            catId: banner?.ID,
          });
          break;
        case '3': // 3 means subcat, need to redirect it to plp
          navigation.navigate(SCREENS.productListing, {
            title: banner?.NAME,
            subCatId: banner?.ID,
            sortBy: 'prd_code',
          });
          break;
        default:
          break;
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (allSubCats?.data) {
      const result = shuffleArray([...allSubCats?.data]);
      // console.log(result);
      setSelectedSubCats(result.slice(0, 4));
      // setSelectedSubCats(allSubCats?.data?.slice(0, 4));
    }
  }, [allSubCats]);

  if (banner1Loading || hotSellingLoading) {
    return <CustomLoader />;
  }

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetchBanner1();
    await refetchHotSelling();
    await refetchNailArt();
    await refetchMakeup();
    await refetchHairCare();
    await refetchNewArrival();
    await refetchDeals();
    await refetchSubCats();
    await refetchSpotLight();
    setRefreshing(false);
  };

  const backendDateStr = '04/04/2025 12:00:00';
  const backedDate = new Date(backendDateStr.split('/').reverse().join('-'));

  const currentDate = new Date();

  return (
    <ScrollView
      contentContainerStyle={styles.parentContainer}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          tintColor={COLORS.primary}
          titleColor={COLORS.primary}
          onRefresh={handleRefresh}
          colors={[COLORS.primary]}
        />
      }>
      <View>
        <FlatList
          data={banner1?.data}
          keyExtractor={(item, i) => i}
          showsHorizontalScrollIndicator={false}
          onScroll={Animated.event(
            [{nativeEvent: {contentOffset: {x: scrollX}}}],
            {
              useNativeDriver: false,
            },
          )}
          pagingEnabled
          horizontal
          decelerationRate={'normal'}
          scrollEventThrottle={16}
          renderItem={({item}) => {
            return (
              <Pressable
                // style={{backgroundColor: COLORS.dullBg}}
                onPress={() => handleBannerPress(item)}>
                <ImageBackground
                  source={{uri: item?.IMG_NAME}}
                  style={styles.homeBannerStyle}
                  resizeMode="stretch"
                />
              </Pressable>
            );
          }}
        />
      </View>
      {/* Best Sellers */}
      {hotSelling?.data[0]?.result !== 0 &&
        hotSelling?.data[0]?.result !== 255 && (
          <View style={styles.listContainer}>
            <View style={styles.viewAllContainer}>
              <Text style={styles.listHeading}>Bestsellers</Text>
              <ViewAllButton
                title={'View All'}
                onPress={() => navigation.navigate(SCREENS.hotSelling)}
              />
            </View>
            <FlatList
              data={hotSelling?.data}
              renderItem={({item}) => (
                <HomeProductCard
                  item={item}
                  additionalParentContainerStyles={{width: windowWidth / 2.11}}
                />
              )}
              contentContainerStyle={{paddingHorizontal: 10}}
              keyExtractor={item => item.id}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            />
          </View>
        )}
      <View style={styles.dashedLine} />
      {/* Deals of the Day */}
      {deals?.data[0]?.result !== 0 &&
        deals?.data[0]?.result !== 255 &&
        (showDeal ? (
          <View style={styles.listContainer}>
            <View style={[styles.viewAllContainer, {justifyContent: 'center'}]}>
              <Text style={styles.listHeading}>Deals of the Day</Text>
            </View>
            {deals?.data && deals?.data[0]?.ENDDATE && (
              <CircularTime endDate={deals?.data[0]?.ENDDATE} />
            )}
            <FlatList
              data={deals?.data}
              renderItem={({item}) => (
                <HomeProductCard
                  item={item}
                  additionalParentContainerStyles={{width: windowWidth / 2.11}}
                />
              )}
              contentContainerStyle={{paddingHorizontal: 10}}
              keyExtractor={item => item.id}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            />
          </View>
        ) : null)}
      {/* Professional Nail Art */}
      {nailArt?.data[0]?.result !== 0 && nailArt?.data[0]?.result !== 255 && (
        <View style={styles.listContainer}>
          <View style={styles.viewAllContainer}>
            <Text style={styles.listHeading}>Professional Nail Art</Text>
            <ViewAllButton
              title={'View All'}
              onPress={() =>
                navigation.navigate(SCREENS.productListing, {
                  title: 'GEL POLISH',
                  subCatId: '212',
                  sortBy: 'prd_code',
                })
              }
            />
          </View>
          <View style={styles.outerContainer}>
            <FlatList
              data={nailArt?.data}
              renderItem={({item}) => (
                <HomeProductCard
                  item={item}
                  additionalParentContainerStyles={{width: windowWidth / 2.11}}
                />
              )}
              contentContainerStyle={{}}
              keyExtractor={item => item.id}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            />
          </View>
        </View>
      )}
      <View style={styles.dashedLine} />
      {/* New Arrival */}
      {newArrival?.data[0]?.result !== 0 &&
        newArrival?.data[0]?.result !== 255 && (
          <View style={styles.listContainer}>
            <View style={styles.viewAllContainer}>
              <Text style={styles.listHeading}>New Arrivals</Text>
              <ViewAllButton
                title={'View All'}
                onPress={() => navigation.navigate(SCREENS.newArrival)}
              />
            </View>
            <FlatList
              data={newArrival?.data}
              renderItem={({item}) => (
                <HomeProductCard
                  item={item}
                  additionalParentContainerStyles={{width: windowWidth / 2.11}}
                />
              )}
              contentContainerStyle={{paddingHorizontal: 10}}
              keyExtractor={item => item.id}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            />
          </View>
        )}
      <View style={styles.dashedLine} />
      {/* Makeup */}
      {makeUp?.data[0]?.result !== 0 && makeUp?.data[0]?.result !== 255 && (
        <View style={styles.listContainer}>
          <View style={styles.viewAllContainer}>
            <Text style={styles.listHeading}>Makeup</Text>
            <ViewAllButton
              title={'View All'}
              onPress={() =>
                navigation.navigate(SCREENS.productListing, {
                  title: 'FOUNDATION',
                  subCatId: '210',
                  sortBy: 'prd_code',
                })
              }
            />
          </View>
          <FlatList
            data={makeUp?.data}
            renderItem={({item}) => (
              <HomeProductCard
                item={item}
                additionalParentContainerStyles={{width: windowWidth / 2.11}}
              />
            )}
            contentContainerStyle={{paddingHorizontal: 10}}
            keyExtractor={item => item.id}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
          />
        </View>
      )}
      <View style={styles.dashedLine} />
      <Featured />
      {hairCare?.data[0]?.result !== 0 && hairCare?.data[0]?.result !== 255 && (
        <View style={styles.listContainer}>
          <View style={styles.viewAllContainer}>
            <Text style={styles.listHeading}>Haircare</Text>
            <ViewAllButton
              title={'View All'}
              onPress={() =>
                navigation.navigate(SCREENS.productListing, {
                  title: 'CONDITIONER',
                  subCatId: '198',
                  sortBy: 'prd_code',
                })
              }
            />
          </View>
          <FlatList
            data={hairCare?.data}
            renderItem={({item}) => (
              <HomeProductCard
                item={item}
                additionalParentContainerStyles={{width: windowWidth / 2.11}}
              />
            )}
            contentContainerStyle={{paddingHorizontal: 10}}
            keyExtractor={item => item.id}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
          />
        </View>
      )}
      <View style={styles.dashedLine} />
      {spotLight?.data[0]?.result !== 0 &&
        spotLight?.data[0]?.result !== 255 && (
          <View style={styles.listContainer}>
            <View style={styles.viewAllContainer}>
              <Text style={styles.listHeading}>
                {spotLight?.data[0]?.TITLE}
              </Text>
              {/* <ViewAllButton
              title={'View All'}
              onPress={() =>
                navigation.navigate(SCREENS.productListing, {
                  title: 'CONDITIONER',
                  subCatId: '198',
                  sortBy: 'prd_code',
                })
              }
            /> */}
            </View>
            <FlatList
              data={spotLight?.data}
              renderItem={({item}) => (
                <HomeProductCard
                  item={item}
                  additionalParentContainerStyles={{width: windowWidth / 2.11}}
                  hasSpotlight={true}
                />
              )}
              contentContainerStyle={{paddingHorizontal: 10}}
              keyExtractor={item => item.id}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            />
          </View>
        )}
    </ScrollView>
  );
};

export default HomeRevamp;

const styles = StyleSheet.create({
  parentContainer: {
    paddingVertical: SIZES.paddingY,
    gap: 25,
    backgroundColor: '#271024',
  },
  searchContainer: {
    backgroundColor: COLORS.dullBg,
    paddingHorizontal: 15,
    marginHorizontal: SIZES.marginX,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  homeBannerStyle: {
    width: windowWidth - 30,
    alignSelf: 'center',
    marginHorizontal: 15,
    aspectRatio: 2 / 0.9,
    overflow: 'hidden',
    borderRadius: 15,
  },
  homeBanner2Style: {
    width: windowWidth - 30,
    alignSelf: 'center',
    aspectRatio: 2 / 0.9,
    overflow: 'hidden',
    borderRadius: 15,
    backgroundColor: COLORS.dullBg,
  },
  listHeading: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 26,
    color: '#FFFFFF',
  },
  viewAllContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.paddingX,
    marginBottom: 8,
  },
  viewAllText: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.primary,
  },
  outerContainer: {
    marginTop: 10,
    backgroundColor: '#401A3B',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  suggestionContainer: {
    paddingHorizontal: SIZES.paddingX,
    flexWrap: 'wrap',
    width: '100%',
    gap: 20,
    // display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  banner3Container: {
    width: windowWidth - 34,
    aspectRatio: 2 / 0.9,
    alignSelf: 'center',
    overflow: 'hidden',
    borderRadius: 10,
    alignItems: 'flex-end',
    gap: 5,
    backgroundColor: COLORS.dullBg,
  },
  banner3SubTitle: {
    fontFamily: FONTS.robotoLight,
    fontSize: 13,
    textAlign: 'right',
    width: '40%',
  },
  banner3Title: {
    fontFamily: FONTS.robotoLight,
    fontSize: 30,
  },
  dashedLine: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#FF6C86',
  },
});
