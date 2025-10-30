import {View, Text, StyleSheet, FlatList} from 'react-native';
import React, {useEffect} from 'react';
import StackHeader from '../../components/headers/StackHeader';
import SubCategoryCard from '../../components/cards/SubCategoryCard';
import {FONTS, SIZES} from '../../theme/theme';
import SCREENS from '../../navigator/screens';
import apis from '../../axios/apis';
import {useQuery} from '@tanstack/react-query';
import CustomLoader from '../../components/CustomLoader';
import NoDataAvl from '../../components/NoDataAvl';

const SubCategory = ({navigation, route}) => {
  const {data: allSubCat, isLoading: subCatLoading} = useQuery({
    queryKey: ['subCats', route?.params?.catId],
    queryFn: () => apis.getSubCategories(route.params.catId),
  });

  useEffect(() => {
    navigation.setOptions({
      header: () => (
        <StackHeader
          title={route.params.catName}
          search
          cart
          wishlist
          navigation={navigation}
        />
      ),
    });
  }, [route.params]);

  const handlePress = _item => {
    navigation.navigate(SCREENS.productListing, {
      title: _item?.SUBCATG,
      subCatId: _item?.SUBCATGID,
      sortBy: 'prd_code',
    });
  };

  if (subCatLoading) {
    return <CustomLoader />;
  }

  if (!subCatLoading && allSubCat?.data[0]?.result === 0) {
    return <NoDataAvl label={'No Data Found'} />;
  }

  return (
    <View style={styles.parentContainer}>
      <FlatList
        data={allSubCat?.data}
        showsVerticalScrollIndicator={false}
        keyExtractor={_item => _item.SUBCATGID + Math.random(100)}
        style={styles.flatListStyle}
        numColumns={2}
        renderItem={({item}) => {
          return (
            <SubCategoryCard
              key={item.SUBCATGID}
              image={item.IMGNAME}
              title={item.SUBCATG}
              onPress={() => handlePress(item)}
            />
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
  },
  flatListStyle: {
    paddingHorizontal:10,
    flex: 1,
  },
});

export default SubCategory;
