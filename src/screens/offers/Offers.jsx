import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  RefreshControl,
  Dimensions,
} from 'react-native';
import React, {useState} from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import apis from '../../axios/apis';
import {useQuery} from '@tanstack/react-query';
import OfferCard from '../../components/cards/OfferCard';
import ProductCard from '../../components/cards/ProductCard';
import SCREENS from '../../navigator/screens';
import CustomLoader from '../../components/CustomLoader';
import NoDataAvl from '../../components/NoDataAvl';

const Offers = ({navigation}) => {
  const [refreshing, setRefreshing] = useState(false);
  const windoWidth = Dimensions.get('window').width;

  const {
    data: catOffers,
    refetch: catRefetch,
    isLoading: catLoading,
  } = useQuery({
    queryKey: ['catOffers'],
    queryFn: () => apis.getOfferCats(),
  });

  const {
    data: subCatOffers,
    refetch: subCatRefetch,
    isLoading: subCatLoading,
  } = useQuery({
    queryKey: ['subCatOffers'],
    queryFn: () => apis.getOfferSubCats(),
  });

  const {
    data: productOffers,
    refetch: productRefetch,
    isLoading: productLoading,
  } = useQuery({
    queryKey: ['productOffers'],
    queryFn: () => apis.getOfferProducts(),
  });

  const handleCatPress = item => {
    navigation.navigate(SCREENS.subCategory, {
      catName: item?.CODE,
      catId: item?.CATEGORYID,
    });
  };

  const handleSubCatPress = item => {
    navigation.navigate(SCREENS.productListing, {
      title: item?.CODE,
      subCatId: item?.SUBCATGID,
      sortBy: 'prd_code',
    });
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await catRefetch();
    await subCatRefetch();
    await productRefetch();
    setRefreshing(false);
  };

  if (catLoading || subCatLoading || productLoading) {
    return <CustomLoader />;
  }

  if (
    catOffers?.data[0]?.result === 0 &&
    subCatOffers?.data[0]?.result === 0 &&
    productOffers?.data[0]?.result === 0
  ) {
    return <NoDataAvl label={'No offers at the moment'} />;
  }
  return (
    <ScrollView
      style={{flex: 1}}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.parentContainer}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          tintColor={COLORS.primary}
          titleColor={COLORS.primary}
          onRefresh={handleRefresh}
          colors={[COLORS.primary]}
        />
      }>
      <Text style={styles.offerText}>Offers</Text>
      {catOffers?.data[0]?.result !== 0 && (
        <View>
          <Text style={styles.offerNames}>{catOffers?.data[0].OFFER_NAME}</Text>
          <FlatList
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            data={catOffers?.data}
            keyExtractor={item => item?.SER_NO}
            renderItem={({item}) => {
              return (
                <View style={styles.offerCard}>
                  <OfferCard
                    title={item?.CODE}
                    image={item?.IMGNAME}
                    percentage={`${item?.DISCOUNT}% Off`}
                    handlePress={() => handleCatPress(item)}
                  />
                </View>
              );
            }}
            contentContainerStyle={{
              paddingHorizontal: SIZES.paddingX,
              paddingVertical: 10,
              gap: 20,
            }}
          />
        </View>
      )}
      {subCatOffers?.data[0]?.result !== 0 && (
        <View>
          <Text style={styles.offerNames}>
            {subCatOffers?.data[0].OFFER_NAME}
          </Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={subCatOffers?.data}
            keyExtractor={item => item?.SER_NO}
            renderItem={({item}) => {
              return (
                <View style={styles.offerCard}>
                  <OfferCard
                    title={item?.CODE}
                    image={item?.IMGNAME}
                    percentage={`${item?.DISCOUNT}% Off`}
                    handlePress={() => handleSubCatPress(item)}
                  />
                </View>
              );
            }}
            contentContainerStyle={{
              paddingHorizontal: SIZES.paddingX,
              paddingVertical: 10,
              gap: 20,
            }}
          />
        </View>
      )}
      {productOffers?.data[0]?.result !== 0 && (
        <View>
          <Text style={styles.offerNames}>
            {productOffers?.data[0].OFFER_NAME}
          </Text>
          <FlatList
            data={productOffers?.data}
            renderItem={({item}) => {
              return (
                <ProductCard
                  item={item}
                  additionalParentContainerStyles={{width: windoWidth / 2.11}}
                />
              );
            }}
            keyExtractor={item => item.PRD_CODE}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{paddingHorizontal: 9}}
          />
        </View>
      )}
    </ScrollView>
  );
};

export default Offers;

const styles = StyleSheet.create({
  parentContainer: {
    flexGrow: 1,
    paddingVertical: SIZES.paddingY,
    gap: 20,
  },
  offerText: {
    fontFamily: FONTS.robotoLight,
    paddingHorizontal: SIZES.paddingX,
    fontSize: 20,
    color: COLORS.primaryText,
  },
  offerNames: {
    fontFamily: FONTS.robotoLight,
    paddingHorizontal: SIZES.paddingX,
    fontSize: 18,
    color: COLORS.primaryText,
  },
  offerCard: {
    width: 150,
  },
});
