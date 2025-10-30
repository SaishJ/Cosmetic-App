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

const windowWidth = Dimensions.get('window').width;

const Home = ({navigation}) => {
  const scrollX = React.useRef(new Animated.Value(0)).current;
  const [refreshing, setRefreshing] = useState(false);
  const [selectedSubCats, setSelectedSubCats] = useState([]);
  const {
    data: banner1,
    isLoading: banner1Loading,
    refetch: refetchBanner1,
  } = useQuery({
    queryKey: ['banner1'],
    queryFn: () => apis.getHomeBanner1(),
  });

  const {
    data: banner2,
    isLoading: banner2Loading,
    refetch: refetchBanner2,
  } = useQuery({
    queryKey: ['banner2'],
    queryFn: () => apis.getHomeBanner2(),
  });

  const {
    data: banner3,
    isLoading: banner3Loading,
    refetch: refetchBanner3,
  } = useQuery({
    queryKey: ['banner3'],
    queryFn: () => apis.getHomeBanner3(),
  });

  const {data: allCategory, isLoading: catLoading} = useQuery({
    queryKey: ['allCategory'],
    queryFn: () => apis.getAllCategories(),
  });

  const {
    data: newArrival,
    isLoading: newArrivalLoading,
    refetch: refetchNewArrival,
  } = useQuery({
    queryKey: ['newArrival'],
    queryFn: () =>
      apis.getNewArrival({
        sortBy: 'prd_code',
        page: 1,
        rows: 6,
        type: 1,
      }),
  });

  const {
    data: bestDeals,
    isLoading: bestDealsLoading,
    refetch: refetchBestDeals,
  } = useQuery({
    queryKey: ['bestDeals'],
    queryFn: () =>
      apis.getBestDeals({
        sortBy: 'prd_code',
        page: 1,
        rows: 6,
        type: 3,
      }),
  });

  const {
    data: lastViewed,
    isLoading: lastViewedLoading,
    refetch: refetchLastViewed,
  } = useQuery({
    queryKey: ['lastViewed'],
    queryFn: () =>
      apis.getLastViewed({
        sortBy: 'prd_code',
        page: 1,
        rows: 6,
        type: 2,
      }),
  });

  const {
    data: allSubCats,
    isLoading: allSubCatsLoading,
    refetch: refetchSubCats,
  } = useQuery({
    queryKey: ['allSubCats'],
    queryFn: () => apis.getAllSubCategories(),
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
            page: 1,
            rows: 30,
            priceLow: priceList.priceLow,
            priceHigh: priceList.priceHigh,
          });
          break;
        default:
          break;
      }
    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      refetchLastViewed();
    }, []),
  );

  useEffect(() => {
    if (allSubCats?.data) {
      const result = shuffleArray([...allSubCats?.data]);
      // console.log(result);
      setSelectedSubCats(result.slice(0, 4));
      // setSelectedSubCats(allSubCats?.data?.slice(0, 4));
    }
  }, [allSubCats]);

  if (catLoading || banner1Loading || newArrivalLoading || banner2Loading) {
    return <CustomLoader />;
  }

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetchBanner1();
    await refetchBanner2();
    await refetchBanner3();
    await refetchLastViewed();
    await refetchNewArrival();
    await refetchBestDeals();
    await refetchSubCats();
    setRefreshing(false);
  };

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
      <FlatList
        data={allCategory?.data}
        renderItem={({item}) => <HomeCategoryCard item={item} />}
        horizontal
        keyExtractor={(item, i) => i}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{paddingHorizontal: SIZES.paddingX}}
        ItemSeparatorComponent={() => <View style={{width: 20}}></View>}
      />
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
                style={{backgroundColor: COLORS.dullBg}}
                onPress={() => handleBannerPress(item)}>
                <ImageBackground
                  source={{uri: item?.IMG_NAME}}
                  style={styles.homeBannerStyle}
                  resizeMode="cover"
                />
              </Pressable>
            );
          }}
        />
        <ExpandingDot
          data={banner1?.data}
          scrollX={scrollX}
          activeDotColor={COLORS.primary}
          inActiveDotColor={COLORS.dullText}
          expandingDotWidth={20}
          dotStyle={{
            height: 8,
            width: 8,
          }}
          containerStyle={{
            bottom: -10,
            position: 'relative',
          }}
        />
      </View>
      {/* New Arrival */}
      {newArrival?.data[0]?.result !== 0 &&
        newArrival?.data[0]?.result !== 255 && (
          <View style={styles.listContainer}>
            <View style={styles.viewAllContainer}>
              <Text style={styles.listHeading}>New Arrival</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate(SCREENS.newArrival)}>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={newArrival?.data}
              renderItem={({item}) => (
                <ProductCard
                  item={item}
                  additionalParentContainerStyles={{width: 172}}
                />
              )}
              contentContainerStyle={{paddingHorizontal: 10}}
              keyExtractor={item => item.id}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            />
          </View>
        )}
      <Pressable onPress={() => handleBannerPress(banner2?.data[0])}>
        <ImageBackground
          source={{uri: banner2?.data[0]?.IMG_NAME}}
          style={styles.homeBanner2Style}
          resizeMode="cover"
        />
      </Pressable>
      <View style={styles.suggestionContainer}>
        {selectedSubCats?.map(item => (
          <HomeSuggestionCard
            image={item?.IMGNAME}
            title={item?.SUBCATG}
            subCatId={item?.SUBCATGID}
          />
        ))}
      </View>
      {/* Best Deals */}
      {bestDeals?.data[0]?.result !== 0 &&
        bestDeals?.data[0]?.result !== 255 && (
          <View style={styles.listContainer}>
            <View style={styles.viewAllContainer}>
              <Text style={styles.listHeading}>Best Deals</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate(SCREENS.bestDeals)}>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={bestDeals?.data}
              renderItem={({item}) => (
                <ProductCard
                  item={item}
                  additionalParentContainerStyles={{width: 172}}
                />
              )}
              contentContainerStyle={{paddingHorizontal: 10}}
              keyExtractor={item => item.id}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            />
          </View>
        )}

      <Pressable
        style={styles.banner3Container}
        onPress={() => handleBannerPress(banner3?.data[0])}>
        <ImageBackground
          style={{width: '100%', height: '100%'}}
          source={{uri: banner3?.data[0]?.IMG_NAME}}
          resizeMode="cover"
        />
      </Pressable>
      {/* Last Viewed */}
      {lastViewed?.data[0]?.result !== 0 &&
        lastViewed?.data[0]?.result !== 255 && (
          <View style={styles.listContainer}>
            <View style={styles.viewAllContainer}>
              <Text style={styles.listHeading}>Last Viewed</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate(SCREENS.lastViewed)}>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={lastViewed?.data}
              renderItem={({item}) => (
                <ProductCard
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
    </ScrollView>
  );
};

export default Home;

const styles = StyleSheet.create({
  parentContainer: {
    paddingVertical: SIZES.paddingY,
    gap: 25,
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
    aspectRatio: 2 / 1,
    overflow: 'hidden',
    borderRadius: 15,
  },
  homeBanner2Style: {
    width: windowWidth - 30,
    alignSelf: 'center',
    aspectRatio: 2 / 0.8,
    overflow: 'hidden',
    borderRadius: 15,
    backgroundColor: COLORS.dullBg,
  },
  listHeading: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 16,
  },
  viewAllContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.paddingX,
  },
  viewAllText: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.primary,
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
    aspectRatio: 16 / 9,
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
});
