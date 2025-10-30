import {View, Text, StyleSheet, FlatList} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/Octicons';
import {COLORS, FONTS} from '../../theme/theme';
import FastImage from 'react-native-fast-image';

const ReviewCard = ({author, rating, postedOn, description, images}) => {
  return (
    <View style={styles.parentContainer}>
      <View style={styles.headerContainer}>
        <Text style={styles.authorName}>{author}</Text>
        <View
          style={[
            styles.ratingContainer,
            {backgroundColor: rating > 3 ? '#66D97F' : '#FFD074'},
          ]}>
          <Text style={styles.ratingText}>{rating}</Text>
          <Icon name="star-fill" size={10} color="#FFFFFF" />
        </View>
      </View>
      <Text style={styles.postedOnText}>{postedOn}</Text>
      <Text style={styles.descriptionText}>{description}</Text>
      <FlatList
        data={images}
        renderItem={item => (
          <FastImage
            style={styles.customerImage}
            // source={{uri: item}}
            resizeMode="cover"
          />
        )}
        horizontal={true}
        ItemSeparatorComponent={() => <View style={{width: 8}}></View>}
        contentContainerStyle={styles.photoFlatlistStyle}
      />
    </View>
  );
};

export default ReviewCard;

const styles = StyleSheet.create({
  parentContainer: {
    gap: 2,
    borderBottomWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    paddingVertical: 20,
  },
  headerContainer: {flexDirection: 'row', alignItems: 'center', gap: 10},
  ratingContainer: {
    paddingHorizontal: 15,
    borderRadius: 50,
    paddingVertical: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  authorName: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 15,
  },
  ratingText: {
    fontSize: 11,
    color: '#FFFFFF',
  },
  postedOnText: {
    color: COLORS.dullText,
    fontFamily: FONTS.robotoLight,
    fontSize: 11,
  },
  descriptionText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 13,
    marginTop: 5,
  },
  customerImage: {
    width: 90,
    height: 90,
    backgroundColor: 'grey',
    marginTop:5
  },
});
