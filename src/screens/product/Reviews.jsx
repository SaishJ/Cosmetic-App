import {View, Text, StyleSheet, FlatList} from 'react-native';
import React from 'react';
import {useQuery} from '@tanstack/react-query';
import CustomLoader from '../../components/CustomLoader';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import ReviewCard from '../../components/cards/ReviewCard';
import FastImage from 'react-native-fast-image';

const Reviews = ({navigation, route}) => {
  params = {prdName, prdImg, prdCode, prdRate} = route.params;

  const {data: reviews, isLoading: reviewsLoading} = useQuery({
    queryKey: ['reviews', prdCode],
    queryFn: () => apis.getProductReview(prdId),
  });

  if (reviewsLoading) {
    return <CustomLoader />;
  }

  return (
    <View style={styles.parentContainer}>
      <View style={styles.produtCard}>
        <FastImage source={{uri: prdImg}} resizeMode='contain' style={styles.imageStyle} />
        <View style={styles.textContainer}>
          <Text style={styles.idText}>Product ID : {prdCode}</Text>
          <Text style={styles.titleText}>{prdName}</Text>
          <Text style={styles.priceText}>₹ {prdRate}</Text>
        </View>
      </View>
      <FlatList
        data={reviews?.data}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item?.ID}
        renderItem={({item}) => (
          <ReviewCard
            key={item?.ID}
            author={item?.NAME}
            rating={item?.RATING}
            description={item?.REVIEW}
            images={item?.images}
            postedOn={item?.postingDate}
          />
        )}
      />
    </View>
  );
};

export default Reviews;

const styles = StyleSheet.create({
  parentContainer: {
    paddingHorizontal: SIZES.paddingX,
    paddingVertical: SIZES.paddingY / 2,
    gap: 20,
    flex:1
  },
  produtCard: {
    padding: 10,
    flexDirection: 'row',
    zIndex: 1,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.16,
    shadowRadius: 1.51,
    elevation: 3,
    borderRadius: 20,
    gap: 15,
    backgroundColor: '#FFFFFF',
  },
  imageStyle: {
    borderRadius: 17,
    width: '35%',
    aspectRatio: 1,
    alignSelf: 'center',
  },
  textContainer: {
    marginTop: 10,
    width: '50%',
    gap: 5,
  },
  idText: {fontFamily: FONTS.robotoLight, color: COLORS.dullText, fontSize: 12},
  titleText: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 16,
  },
  priceText: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 15,
  },
});
