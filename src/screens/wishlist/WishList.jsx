import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  TouchableWithoutFeedback,
  Dimensions,
  // Modal
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import IMAGES from '../../assets/images/images';
import Icon from 'react-native-vector-icons/SimpleLineIcons';
import {RadioButton} from 'react-native-paper';
import ProductCard from '../../components/cards/ProductCard';
import Modal from 'react-native-modal';
import StackHeader from '../../components/headers/StackHeader';
import ContainedButton from '../../components/buttons/ContainedButton';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import CustomMarker from '../../components/CustomMarker';
import CustomLabel from '../../components/CustomLabel';
import SCREENS from '../../navigator/screens';
import apis from '../../axios/apis';
import { useQuery } from '@tanstack/react-query';
import CustomLoader from '../../components/CustomLoader';
import NoDataAvl from '../../components/NoDataAvl';
import { numOfProductsList, sortList } from '../../constants/constans';

const windowHeight = Dimensions.get('window').height;

const WishList = ({navigation, route}) => {
  const [numOfItems, setNumOfItems] = useState(30);
  const [menuVisible, setMenuVisible] = useState(false);
  const [sortVisible, setSortVisible] = useState(false);
  const [filterVisible, setFilterVisible] = useState(false);
  const [sortCondition, setSortCondition] = useState('');

  
  const {  
    data:wishlistData
    ,isLoading:wishlistLoading
  } = useQuery({
    queryKey: ['wishlist'],
    queryFn: () => apis.getWishlist(),
  });




  const handleNoOFProductChange = value => {
    setNumOfItems(value);
    setMenuVisible(false);
  };

  const handleFilter = () => {};

  const handleSort = () => {};

  useEffect(() => {
    navigation.setOptions({
      header: () => (
        <StackHeader
          title={'Wishlist'}
          subTitle={`${
            wishlistData?.data[0]?.result !== 0
              ? wishlistData?.data?.length || 0
              : 0
          } ${wishlistData?.data?.length > 1 ? 'Products' : 'Product'}`}
          search
          cart
          navigation={navigation}
        />
      ),
    });
  }, [wishlistData]);

  
  if (wishlistLoading) {
    return <CustomLoader />;
  }

  if (!wishlistLoading && wishlistData?.data[0]?.result == 0) {
    return <NoDataAvl label={'No Product Found'} />;
  }

  return (
    <View style={styles.parentContainer}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* <View style={styles.btnConainer}>
          <TouchableOpacity
            onPress={() => setSortVisible(true)}
            style={styles.sortBtn}
            activeOpacity={SIZES.activeOpacity}>
            <Image source={IMAGES.filterIcon} />
            <Text style={styles.btnText}>Sort</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate(SCREENS.filter)}
            style={styles.sortBtn}
            activeOpacity={SIZES.activeOpacity}>
            <Image source={IMAGES.filterIcon} />
            <Text style={styles.btnText}>Filter</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.numProduct}>
          <Text style={styles.numProductText}>No. of Products : </Text>
          <View styles={styles.menuContainer}>
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => setMenuVisible(!menuVisible)}
              style={styles.numContainer}>
              <Text>{numOfItems}</Text>
              <Icon name="arrow-down" />
            </TouchableOpacity>
            {menuVisible && (
              <View style={styles.numChildContainer}>
                {numOfProductsList.map(item => (
                  <TouchableOpacity
                    activeOpacity={SIZES.activeOpacity}
                    onPress={() => handleNoOFProductChange(item)}>
                    <Text>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
          <View style={styles.clearFilterContainer}>
            <TouchableOpacity
              style={styles.clearFilterBtn}
              activeOpacity={SIZES.activeOpacity}>
              <Text style={styles.clearFilterText}>Clear Filters</Text>
            </TouchableOpacity>
          </View>
        </View> */}
        <View style={styles.productContainer}>
          <FlatList
            data={wishlistData?.data}
            renderItem={({item}) => (
              <View style={styles.cardContainer}>
                <ProductCard item={item} defaultFav={true} />
              </View>
            )}
            keyExtractor={item => item.id}
            numColumns={2}
          />
        </View>
      </ScrollView>

      {/* sorting modal */}
      <Modal
        isVisible={sortVisible}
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
            onValueChange={newValue => setSortCondition(newValue)}
            value={sortCondition}>
            {sortList.map(item => (
              <View key={item.id} style={styles.radioContainer}>
                <Text style={styles.radioText}>{item.label}</Text>
                <RadioButton value={item.value} />
              </View>
            ))}
          </RadioButton.Group>
        </View>
      </Modal>
      {/* filter modal  */}
    </View>
  );
};

export default WishList;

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
    paddingTop: 5,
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

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,
    elevation: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    zIndex: 3,
  },
  numChildContainer: {
    backgroundColor: '#FFFFFF',
    width: 64,
    borderColor: '#A7A7A733',
    borderWidth: 1,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,
    elevation: 5,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    gap: 15,
    zIndex: 2,
    paddingVertical: 15,
    position: 'absolute',
    top: 30,
    alignSelf: 'center',
    flexDirection: 'column',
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
  productContainer: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  cardContainer: {
    width: '50%',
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
});
