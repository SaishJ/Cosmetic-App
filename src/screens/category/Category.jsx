import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  RefreshControl,
} from 'react-native';
import React from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import CategoryCard from '../../components/cards/CategoryCard';
import SCREENS from '../../navigator/screens';
import {useQuery} from '@tanstack/react-query';
import apis from '../../axios/apis';
import CustomLoader from '../../components/CustomLoader';

const Category = ({navigation}) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const {
    data: allCategory,
    isLoading: catLoading,
    refetch: refetchCat,
  } = useQuery({
    queryKey: ['allCategory'],
    queryFn: () => apis.getAllCategories(),
  });

  const handlePress = item => {
    navigation.navigate(SCREENS.subCategory, {
      catName: item?.CATEGORY,
      catId: item?.ID,
    });
  };

  if (catLoading) {
    return <CustomLoader />;
  }

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetchCat();
    setRefreshing(false);
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={styles.parentContainer}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          tintColor={COLORS.primary}
          titleColor={COLORS.primary}
          onRefresh={handleRefresh}
          colors={[COLORS.primary]}
        />
      }>
      <Text style={styles.categorieText}>All Categories</Text>
      <FlatList
        data={allCategory?.data}
        showsVerticalScrollIndicator={false}
        keyExtractor={_item => {
          return _item.ID + Math.random(100);
        }}
        style={styles.flatListStyle}
        numColumns={2}
        renderItem={({item, index}) => {
          return (
            <CategoryCard
              key={item.ID}
              image={item.IMGNAME}
              title={item.CATEGORY}
              onPress={() => handlePress(item)}
            />
          );
        }}
      />
    </ScrollView>
  );
};

export default Category;

const styles = StyleSheet.create({
  parentContainer: {
    paddingVertical: SIZES.paddingY,
    flex: 1,
  },
  categorieText: {
    paddingHorizontal: SIZES.paddingX,
    fontFamily: FONTS.robotoLight,
    fontSize: 18,
    marginBottom: 25,
  },
  flatListStyle: {
    flex: 1,
    paddingHorizontal: 15,
  },
});
