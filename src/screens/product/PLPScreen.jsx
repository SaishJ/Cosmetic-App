import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  KeyboardAvoidingView,
  Dimensions,
  Platform,
  // Modal
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import IMAGES from '../../assets/images/images';
import Icon from 'react-native-vector-icons/SimpleLineIcons';
import {Menu, RadioButton} from 'react-native-paper';
import ProductCard from '../../components/cards/ProductCard';
import Modal from 'react-native-modal';
import StackHeader from '../../components/headers/StackHeader';
import ContainedButton from '../../components/buttons/ContainedButton';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import CustomMarker from '../../components/CustomMarker';
import CustomLabel from '../../components/CustomLabel';
import {useMutation} from '@tanstack/react-query';
import apis from '../../axios/apis';
import CustomLoader from '../../components/CustomLoader';
import NoDataAvl from '../../components/NoDataAvl';
import {numOfProductsList, priceList, sortList} from '../../constants/constans';
import Toast from 'react-native-toast-message';

const windowHeight = Dimensions.get('window').height;
const OS = Platform.OS;

const PLPScreen = ({navigation, route}) => {
  const [menuVisible, setMenuVisible] = useState(false);
  const [sortVisible, setSortVisible] = useState(false);
  const [filterVisible, setFilterVisible] = useState(false);
  const [tempFiltersVal, setTempFiltersVal] = useState([
    priceList.priceLow,
    priceList.priceHigh,
  ]);
  const [requestProps, setRequestProps] = useState({});
  const [products, setProducts] = useState([]);

  const handleNoOFProductChange = value => {
    let newReqBody = {...requestProps, page: 1, rows: value};
    setRequestProps(newReqBody);
    allProductsMutate(newReqBody);
    setMenuVisible(false);
  };

  const handleHeaderTitle = count => {
    navigation.setOptions({
      header: () => (
        <StackHeader
          title={route?.params?.title}
          subTitle={count + ' ' + `${count > 1 ? 'Products' : 'Product'}`}
          search
          cart
          wishlist
          navigation={navigation}
        />
      ),
    });
  };

  const handleFilter = () => {
    const newReqProps = {
      ...requestProps,
      priceLow: tempFiltersVal[0],
      priceHigh: tempFiltersVal[1],
      page: 1,
    };
    setRequestProps(newReqProps);
    allProductsMutate(newReqProps);
    setFilterVisible(false);
  };

  const handleSort = newValue => {
    let newReqProps = {...requestProps, sortBy: newValue};
    setRequestProps(newReqProps);
    allProductsMutate(newReqProps);
    setSortVisible(false);
  };

  const handleClearFilter = () => {
    if (!requestProps.priceHigh) {
      return Toast.show({type: 'info', text1: 'No filters were applied'});
    }
    const temProps = {
      ...requestProps,
      priceLow: '',
      priceHigh: '',
      page: 1,
    };
    setRequestProps(temProps);
    setTempFiltersVal([priceList.priceLow, priceList.priceHigh]);
    allProductsMutate(temProps);
  };

  const handleLoadMore = () => {
    const nextPage = requestProps.page + 1;
    let newProps = {...requestProps, page: nextPage};
    setRequestProps(newProps);
    loadMoreMutate(newProps);
  };

  const {
    mutate: allProductsMutate,
    isPending: allProductLoading,
    refetch,
  } = useMutation({
    mutationKey: ['products', route?.params.subCatId],
    mutationFn: payload => apis.getAllProducts(payload),
    onSuccess: ({data}) => {
      if (data[0].result === 0) {
        setProducts([]);
        handleHeaderTitle(0);
      } else {
        setProducts(data);
        handleHeaderTitle(data[0]?.CNT);
      }
    },
  });

  const {mutate: loadMoreMutate, isPending: loadMorePending} = useMutation({
    mutationKey: ['loadMore'],
    mutationFn: payload => apis.getAllProducts(payload),
    onSuccess: ({data}) => {
      if (data[0].result === 0) {
        return;
      } else {
        setProducts([...products, ...data]);
      }
    },
  });

  useEffect(() => {
    navigation.setOptions({
      header: () => (
        <StackHeader
          title={route?.params?.title}
          search
          cart
          wishlist
          navigation={navigation}
        />
      ),
    });
    let tempReqProp = {
      ...route.params,
      sortBy: 'prd_code',
      page: 1,
      rows: 30,
    };
    setRequestProps(tempReqProp);
    allProductsMutate(tempReqProp);
  }, [route.params?.subCatId]);

  if (allProductLoading && requestProps.page === 1) {
    return <CustomLoader />;
  }

  return (
    <View style={styles.parentContainer}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.btnConainer}>
          <TouchableOpacity
            onPress={() => setSortVisible(true)}
            style={styles.sortBtn}
            activeOpacity={SIZES.activeOpacity}>
            <Image source={IMAGES.filterIcon} />
            <Text style={styles.btnText}>Sort</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilterVisible(true)}
            style={styles.sortBtn}
            activeOpacity={SIZES.activeOpacity}>
            <Image source={IMAGES.filterIcon} />
            <Text style={styles.btnText}>Filter</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.numProduct}>
          <Text style={styles.numProductText}>No. of Products : </Text>
          <View styles={styles.menuContainer}>
            <Menu
              visible={menuVisible}
              theme={{colors: {primary: '#FFF', secondary: '#FFF'}}}
              onDismiss={() => setMenuVisible(false)}
              contentStyle={{
                width: 64,
                backgroundColor: '#FFF',
                borderRadius: 10,
                overflow: 'hidden',
              }}
              style={{width: 65}}
              anchorPosition="bottom"
              anchor={
                <TouchableOpacity
                  activeOpacity={1}
                  onPress={() => setMenuVisible(!menuVisible)}
                  style={styles.numContainer}>
                  <Text>{requestProps?.rows}</Text>
                  <Icon name="arrow-down" />
                </TouchableOpacity>
              }>
              {numOfProductsList.map(item => (
                <Menu.Item
                  onPress={() => {
                    handleNoOFProductChange(item);
                  }}
                  title={item}
                  style={{height: 35, width: 64, overflow: 'hidden'}}
                />
              ))}
            </Menu>
          </View>
          {requestProps?.priceHigh ? (
            <View style={styles.clearFilterContainer}>
              <TouchableOpacity
                style={styles.clearFilterBtn}
                onPress={handleClearFilter}
                activeOpacity={SIZES.activeOpacity}>
                <Text style={styles.clearFilterText}>Clear Filters</Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>

        {products.length ? (
          <View style={styles.productContainer}>
            <FlatList
              data={products}
              style={{zIndex: 1}}
              contentContainerStyle={{zIndex: 1}}
              renderItem={({item}) => (
                <View style={styles.cardContainer}>
                  <ProductCard item={item} />
                </View>
              )}
              keyExtractor={item => item?.PRD_CODE}
              numColumns={2}
            />
            {products.length < products[0]?.CNT && (
              <ContainedButton
                title={'Load More'}
                loading={loadMorePending}
                onPress={handleLoadMore}
                additionalBtnStyles={{width: '50%', alignSelf: 'center'}}
              />
            )}
          </View>
        ) : (
          <NoDataAvl label={'No Product Found'} />
        )}
      </ScrollView>

      {/* sorting modal */}
      <Modal
        isVisible={sortVisible}
        statusBarTranslucent={true}
        style={{margin: 0, justifyContent: 'flex-end'}}
        // animationInTiming={500}
        // animationOutTiming={500}
        hideModalContentWhileAnimating={true}
        useNativeDriver={true}
        onBackdropPress={() => {
          setSortVisible(false);
        }}
        onBackButtonPress={() => setSortVisible(false)}>
        <View style={styles.sortContainer}>
          <Text style={styles.sortHeader}>Sort By</Text>
          <RadioButton.Group
            style={styles}
            onValueChange={newValue => handleSort(newValue)}
            value={requestProps?.sortBy}>
            {sortList.map(item => (
              <View key={item.id} style={styles.radioContainer}>
                <Text style={styles.radioText}>{item.label}</Text>
                <RadioButton.Android value={item.value} />
              </View>
            ))}
          </RadioButton.Group>
        </View>
      </Modal>
      {/* filter modal  */}
      <Modal
        statusBarTranslucent={true}
        isVisible={filterVisible}
        style={{margin: 0, justifyContent: 'flex-end'}}
        // animationInTiming={500}
        // animationOutTiming={500}
        hideModalContentWhileAnimating={true}
        useNativeDriver={true}
        // onBackdropPress={() => {
        //   setFilterVisible(false);
        // }}
        onBackButtonPress={() => setFilterVisible(false)}>
        <KeyboardAvoidingView
          behavior={OS === 'android' ? 'padding' : 'padding'}>
          <View style={styles.filterContainer}>
            <Text style={styles.filterHeader}>Filter By</Text>
            <Text style={styles.priceText}>Price</Text>

            <View style={styles.filterSliderContainer}>
              <MultiSlider
                enableLabel={true}
                enabledTwo={true}
                values={[tempFiltersVal[0], tempFiltersVal[1]]}
                min={priceList.priceLow}
                max={priceList.priceHigh}
                minMarkerOverlapDistance={25}
                // onValuesChangeStart={this.disableScroll}
                onValuesChangeFinish={val => {
                  setTempFiltersVal(val);
                }}
                customMarker={CustomMarker}
                // customLabel={() => null}
                customLabel={CustomLabel}
                selectedStyle={{backgroundColor: 'grey'}}
                unselectedStyle={{backgroundColor: '#EAEAEA'}}
              />
            </View>
            {/* <View style={styles.inputParentContainer}>
              <View style={styles.inputChild}>
                <Text style={styles.inputText}>From</Text>
                <TextInput
                  value={tempFiltersVal[0].toString()}
                  style={styles.inputStyle}
                  keyboardType="number-pad"
                  onChangeText={val => {
                    const stringContainsOnlyNumbers = /^[0-9]+$/;
                    if (!stringContainsOnlyNumbers.test(val)) return;
                    if (
                      Number(val) > tempFiltersVal[1] ||
                      Number(val) < priceList.priceLow
                    )
                      return;
                    setTempFiltersVal(prev => [Number(val), prev[1]]);
                  }}
                />
              </View>
              <Divider style={{width: '50%', backgroundColor: 'black'}} />
              <View style={styles.inputChild}>
                <Text style={styles.inputText}>To</Text>
                <TextInput
                  value={tempFiltersVal[1].toString()}
                  style={styles.inputStyle}
                  keyboardType="number-pad"
                  onChangeText={val => {
                    const stringContainsOnlyNumbers = /^[0-9]+$/;
                    if (!stringContainsOnlyNumbers.test(val)) return;
                    if (
                      Number(val) > priceList.priceHigh ||
                      Number(val) < tempFiltersVal[0]
                    )
                      return;
                    setTempFiltersVal(prev => [prev[0], Number(val)]);
                  }}
                />
              </View>
            </View> */}
            <View style={styles.filterBtnContainer}>
              <ContainedButton
                title={'Close'}
                additionalBtnStyles={{flex: 1, backgroundColor: '#FFFFFF'}}
                additionalTextStyles={{color: COLORS.primary}}
                onPress={() => {
                  setTempFiltersVal([
                    requestProps.priceLow
                      ? requestProps.priceLow
                      : priceList.priceLow,
                    requestProps.priceHigh
                      ? requestProps.priceHigh
                      : priceList.priceHigh,
                  ]);
                  setFilterVisible(false);
                }}
              />
              <ContainedButton
                title={'Show Result'}
                additionalBtnStyles={{flex: 1}}
                onPress={handleFilter}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
};

export default PLPScreen;

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
  },
  btnConainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 20,
    paddingVertical: 10,
    paddingHorizontal: SIZES.paddingX,
  },
  sortBtn: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 1,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#A7A7A733',

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,
    elevation: 5,
    flex: 1,
    gap: 10,
  },
  btnText: {
    color: COLORS.primary,
    fontFamily: FONTS.robotoLight,
  },
  numProduct: {
    paddingHorizontal: SIZES.paddingX,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 1,
  },
  numProductText: {
    fontFamily: FONTS.robotoLight,
  },
  numContainer: {
    backgroundColor: '#FFFFFF',
    height: 40,
    width: 65,
    justifyContent: 'center',
    borderColor: '#A7A7A733',
    borderWidth: 1,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,

    shadowColor: '#000000',
    elevation: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,
    zIndex: 10,
  },
  numChildContainer: {
    backgroundColor: '#FFFFFF',
    width: 64,
    // justifyContent: 'center',
    borderColor: '#A7A7A733',
    borderWidth: 1,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    zIndex: 8,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,
    elevation: 5,
    flexDirection: 'row',
    // alignItems: 'center',
    paddingHorizontal: 10,
    gap: 15,
    paddingVertical: 15,
    position: 'absolute',
    top: 30,
    alignSelf: 'center',
    flexDirection: 'column',
  },
  productContainer: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    zIndex: 1,
  },
  cardContainer: {
    width: '50%',
    zIndex: 1,
  },
  menuContainer: {
    position: 'relative',
    alignItems: 'center',
  },
  radioContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  radioText: {
    fontSize: 15,
  },
  sortContainer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 25,
    paddingHorizontal: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  sortHeader: {
    fontSize: 20,
    fontFamily: FONTS.robotoLight,
    color: COLORS.dullText,
    marginBottom: 15,
  },
  filterContainer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 25,
    paddingHorizontal: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    minHeight: windowHeight / 2,
    flexDirection: 'column',
  },
  filterHeader: {
    fontSize: 20,
    fontFamily: FONTS.robotoLight,
    color: COLORS.dullText,
    marginBottom: 15,
  },
  filterText: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 15,
  },
  filterSliderContainer: {
    margin: 5,
    marginTop: 10,
    marginLeft: 15,
  },
  priceText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 19,
  },
  filterBtnContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: 25,
    flex: 1,
    alignItems: 'flex-end',
  },
  clearFilterContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  clearFilterBtn: {
    backgroundColor: '#FFFFFF',

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,
    elevation: 5,
    width: '80%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    paddingVertical: 8,
  },
  clearFilterText: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.primary,
  },
  inputParentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputChild: {
    alignItems: 'center',
    gap: 5,
  },
  inputText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 14,
  },
  inputStyle: {
    backgroundColor: COLORS.dullBg,
    width: 65,
    height: 45,
    borderRadius: 10,
    textAlign: 'center',
    fontFamily: FONTS.robotoLight,
  },
});
