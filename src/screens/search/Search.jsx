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
import Icon from 'react-native-vector-icons/SimpleLineIcons';
import ProductCard from '../../components/cards/ProductCard';
import StackHeader from '../../components/headers/StackHeader';
import {useQuery} from '@tanstack/react-query';
import apis from '../../axios/apis';
import CustomLoader from '../../components/CustomLoader';
import NoDataAvl from '../../components/NoDataAvl';
import { SafeAreaView } from 'react-native-safe-area-context';
import { numOfProductsList } from '../../constants/constans';
import {Menu, RadioButton} from 'react-native-paper';


const windowHeight = Dimensions.get('window').height;

const Search = ({navigation, route}) => {
  const [numOfItems, setNumOfItems] = useState(30);
  const [menuVisible, setMenuVisible] = useState(false);


  const handleNoOFProductChange = value => {
    setNumOfItems(value);
    setMenuVisible(false);
  };

  useEffect(() => {
    navigation.setOptions({
      header: () => (
        <StackHeader
          title={route?.params?.searchText}
          // subTitle={'(100 Products)'}
          search
          cart
          wishlist
          navigation={navigation}
        />
      ),
    });
  }, [route.params]);

  const {
    data: searchData,
    isLoading: searchLoading,
    error,
  } = useQuery({
    queryKey: ['search', route?.params?.searchText,numOfItems],
    queryFn: () => apis.search(1, numOfItems, route?.params?.searchText),
  });


  if (searchLoading) {
    return <CustomLoader />;
  }

  if (searchData?.data[0].result === 0) {
    return <NoDataAvl label={'No Data Found'} />;
  }

  return (
    <View  style={styles.parentContainer}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.totalProduct}>
          {searchData?.data?.length} results found
        </Text>
        {/* <TouchableWithoutFeedback
            style={{zIndex: 10}}
            onPress={() => setMenuVisible(false)}> */}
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
                  <Text>{numOfItems}</Text>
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
        </View>
        {/* </TouchableWithoutFeedback> */}
        <View style={styles.productContainer}>
          <FlatList
            data={searchData?.data}
            renderItem={({item}) => (
              <View style={styles.cardContainer}>
                <ProductCard item={item} />
              </View>
            )}
            keyExtractor={item => item.PRD_CODE}
            numColumns={2}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default Search;

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
  },
  totalProduct: {
    paddingHorizontal: SIZES.paddingX,
    fontFamily: FONTS.robotoMedium,
    color: COLORS.dullText,
    marginBottom: 5,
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
    // justifyContent: 'center',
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
    elevation: 5,
    flexDirection: 'row',
    // alignItems: 'center',
    paddingHorizontal: 10,
    gap: 15,
    zIndex: 2,
    paddingVertical: 15,
    position: 'absolute',
    top: 30,
    alignSelf: 'center',
    flexDirection: 'column',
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
