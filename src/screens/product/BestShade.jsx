import {
  View,
  Text,
  StyleSheet,
  Platform,
  ScrollView,
  FlatList,
} from 'react-native';
import React, {useEffect, useState, useCallback} from 'react';
import {SIZES} from '../../theme/theme';
import SearchInput from '../../components/inputs/SearchInput';
import {useInfiniteQuery, useQuery} from '@tanstack/react-query';
import {useSelector, useDispatch} from 'react-redux';
import apis from '../../axios/apis';
import ShadeCard from '../../components/cards/ShadeCard';
import ContainedButton from '../../components/buttons/ContainedButton';
import ImageView from 'react-native-image-viewing';
import {
  addToShades,
  changeShadeQuantity,
  setSelectedShades,
  setSingleShade,
} from '../../redux/shadeSlice';
import CustomLoader from '../../components/CustomLoader';
import NoDataAvl from '../../components/NoDataAvl';

const platform = Platform.OS;

const BestShades = ({route}) => {
  const [searchText, setSearchText] = useState('');
  const dispatch = useDispatch();
  const [allShades, setAllShades] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const {minOrderQnty} = route.params;
  const [page, setPage] = useState(1);
  const [largeImage, setLargeImage] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const {productData, selectedShades} = useSelector(state => state.shades);

  const {data, isFetching, isLoading} = useQuery({
    queryKey: ['bestShades', productData?.code, page, searchText],
    queryFn: () =>
      apis.getBestSellerShades(productData?.code, page, searchText),
  });

  useEffect(() => {
    if (data?.data) {
      if (data?.data[0]?.result === 0) {
        setAllShades([]);
      } else {
        setAllShades([...allShades, ...data?.data]);
        setTotalProducts(parseInt(data?.data[0]?.TOTROWS));
      }
    }
  }, [data?.data]);

  const handleLoadMore = () => {
    setPage(page + 1);
  };

  const handleShowImage = useCallback(imgSrc => {
    setLargeImage([imgSrc]);
    setIsVisible(true);
  }, []);

  const handleQuantityChange = useCallback((id, newQuantity) => {
    dispatch(
      setSelectedShades({
        prd_code: id,
        quantity: newQuantity,
        rate: productData?.price,
      }),
    );
  }, []);

  const handleSingleShade = useCallback(id => {
    dispatch(setSingleShade([{prd_code: id}]));
  }, []);

  return (
    <ScrollView
      style={{flexGrow: 1}}
      contentContainerStyle={styles.parentContainer}
      showsVerticalScrollIndicator={false}>
      <View style={styles.searchContainer}>
        <SearchInput
          placeholder={'Search for shades'}
          setValue={val => {
            setAllShades([]);
            setSearchText(val);
          }}
          additionalStyles={{paddingVertical: platform === 'ios' ? 15 : 10}}
        />
      </View>
      {isLoading && page === 1 ? (
        <CustomLoader />
      ) : allShades?.length ? (
        <View style={{flex: 1}}>
          <FlatList
            data={allShades}
            keyExtractor={item => item?.PRD_CODE}
            renderItem={({item}) => {
              return (
                <ShadeCard
                  key={item?.PRD_CODE}
                  title={item?.PRD_CODE}
                  image={item?.BESTIMAGE}
                  id={item?.PRD_CODE}
                  minOrderQnty={minOrderQnty}
                  shadeMinOrderQnty={
                    item?.MOQ == '0' ? minOrderQnty : parseInt(item?.MOQ)
                  }
                  handleQuantityChangeProp={handleQuantityChange}
                  handleShowImage={handleShowImage}
                  inStock={parseInt(item?.BESTBALANCE) > 0}
                  avlQuantity={parseInt(item?.BESTBALANCE)}
                  isSelected={selectedShades.some(
                    _shade => _shade.prd_code === item?.PRD_CODE,
                  )}
                  handleSingleShade={handleSingleShade}
                  quantity={
                    selectedShades?.length
                      ? parseInt(
                          selectedShades?.find(
                            prd => prd?.prd_code === item?.PRD_CODE,
                          )?.quantity || 0,
                        )
                      : 0
                  }
                />
              );
            }}
            style={{flex: 1}}
            contentContainerStyle={{
              gap: 20,
              paddingVertical: 20,
              paddingHorizontal: SIZES.paddingX,
            }}
          />
          {allShades.length && allShades.length < totalProducts ? (
            <ContainedButton
              title={'Load More'}
              loading={isFetching}
              onPress={handleLoadMore}
              additionalBtnStyles={{
                width: '50%',
                alignSelf: 'center',
                marginBottom: 20,
              }}
            />
          ) : null}
          <ImageView
            images={largeImage}
            imageIndex={0}
            visible={isVisible}
            onRequestClose={() => setIsVisible(false)}
          />
        </View>
      ) : (
        <NoDataAvl label={'No shade found'} />
      )}
    </ScrollView>
  );
};

export default BestShades;

const styles = StyleSheet.create({
  parentContainer: {
    flexGrow: 1,
  },
  searchContainer: {
    paddingTop: 10,
    minHeight: 50,
    paddingHorizontal: SIZES.paddingX,
  },
});
