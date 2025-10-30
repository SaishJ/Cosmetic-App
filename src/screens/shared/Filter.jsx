import {View, Text, StyleSheet,TouchableOpacity} from 'react-native';
import React, {memo, useCallback, useEffect, useState} from 'react';
import {ScrollView} from 'react-native-gesture-handler';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import ContainedButton from '../../components/buttons/ContainedButton';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import CustomMarker from '../../components/CustomMarker';
import CustomLabel from '../../components/CustomLabel';
import {Checkbox, List} from 'react-native-paper';
import {useQuery} from '@tanstack/react-query';
import apis from '../../axios/apis';
import {priceList} from '../../constants/constans';

const Filter = ({navigation, route}) => {
  const [activeTap, setActiveTap] = useState('pricing');
  const [tempFiltersVal, setTempFiltersVal] = useState([
    route.params.requestProps.priceLow
      ? route.params.requestProps.priceLow
      : priceList.priceLow,
    route.params.requestProps.priceHigh
      ? route.params.requestProps.priceHigh
      : priceList.priceHigh,
  ]);
  const [selectedSubCats, setSelectedSubCats] = useState([
    ...route?.params?.requestProps?.selectedSubCats,
  ]);

  const {data: allCatAndSubcat} = useQuery({
    queryKey: ['getAllCatAndSubcat'],
    queryFn: () => apis.getAllCatAndSubCat(),
  });

  const handleApplyFilter = () => {
    const payload = {
      ...route.params.requestProps,
      selectedSubCats: selectedSubCats,
      priceLow: tempFiltersVal[0],
      priceHigh: tempFiltersVal[1],
      page: 1,
    };
    route.params.setRequestProps(payload);
    route.params.allProductsMutate(payload);
    navigation.goBack();
  };

  const handleCheckPress = useCallback(item => {
    setSelectedSubCats(prev => {
      if (prev.includes(item.SUBCATGID)) {
        return prev.filter(_subCat => _subCat !== item?.SUBCATGID);
      } else {
        return [...prev, item?.SUBCATGID];
      }
    });
  }, []);

  return (
    <View style={styles.parentContainer}>
      <View style={styles.filterContainer}>
        <View style={styles.containerLeft}>
          <TouchableOpacity
            style={
              activeTap === 'pricing'
                ? styles.tabBtnActive
                : styles.tabBtnInActive
            }
            onPress={() => setActiveTap('pricing')}>
            <Text
              style={
                activeTap === 'pricing'
                  ? styles.tabTextActive
                  : styles.tabTextInActive
              }>
              Pricing
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={
              activeTap === 'category'
                ? styles.tabBtnActive
                : styles.tabBtnInActive
            }
            onPress={() => setActiveTap('category')}>
            <Text
              style={
                activeTap === 'category'
                  ? styles.tabTextActive
                  : styles.tabTextInActive
              }>
              Category
            </Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          contentContainerStyle={styles.containerRight}
          showsVerticalScrollIndicator={false}>
          {activeTap === 'pricing' && (
            <PricingFilter
              tempFiltersVal={tempFiltersVal}
              setTempFiltersVal={setTempFiltersVal}
            />
          )}
          {activeTap === 'category' && (
            <CategoryFilter
              allCatAndSubcat={allCatAndSubcat}
              selectedSubCats={selectedSubCats}
              handleCheckPress={handleCheckPress}
              setSelectedSubCats={setSelectedSubCats}
            />
          )}
        </ScrollView>
      </View>
      <View style={styles.bottomBtnContainer}>
        <ContainedButton
          title={'Close'}
          additionalBtnStyles={{
            flex: 1,
            backgroundColor: '#FFFFFF',
            borderRadius: 8,
          }}
          additionalTextStyles={{color: COLORS.primary}}
          onPress={() => navigation.goBack()}
        />
        <ContainedButton
          title={'Show Result'}
          additionalBtnStyles={{
            flex: 1,
            borderRadius: 8,
          }}
          onPress={handleApplyFilter}
        />
      </View>
    </View>
  );
};

export default Filter;

const PricingFilter = memo(({tempFiltersVal, setTempFiltersVal}) => {
  const handleClearFilter = () => {
    setTempFiltersVal([priceList.priceLow, priceList.priceHigh]);
  };

  return (
    <View>
      <TouchableOpacity
        style={styles.clearFilterBtn}
        onPress={handleClearFilter}
        activeOpacity={SIZES.activeOpacity}>
        <Text style={styles.clearFilterText}>Clear Filters</Text>
      </TouchableOpacity>
      <View style={styles.priceFilterCotainer}>
        <Text style={styles.priceText}>Price</Text>
        <View style={{paddingLeft: 10}}>
          <MultiSlider
            enableLabel={true}
            enabledTwo={true}
            values={[tempFiltersVal[0], tempFiltersVal[1]]}
            min={priceList.priceLow}
            max={priceList.priceHigh}
            minMarkerOverlapDistance={25}
            sliderLength={165}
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
      </View>
    </View>
  );
});

const CategoryFilterInnerContaner = memo(
  ({item, isSelected, handleCheckPress}) => {
    return (
      <View style={styles.accordianChild}>
        <Checkbox
          status={isSelected ? 'checked' : 'unchecked'}
          onPress={() => {
            handleCheckPress(item);
          }}
        />
        <Text style={styles.accordianText}>{item.SUBCATG}</Text>
      </View>
    );
  },
);

const CategoryFilter = memo(
  ({
    allCatAndSubcat,
    selectedSubCats,
    handleCheckPress,
    setSelectedSubCats,
  }) => {
    const handleClearFilter = () => {
      setSelectedSubCats([]);
    };

    return (
      <View>
        <TouchableOpacity
          style={[styles.clearFilterBtn]}
          onPress={handleClearFilter}
          activeOpacity={SIZES.activeOpacity}>
          <Text style={styles.clearFilterText}>Clear Filters</Text>
        </TouchableOpacity>
        {allCatAndSubcat?.data?.map(item => (
          <View style={{borderBottomWidth: 1, borderColor: COLORS.dullBg}}>
            <List.AccordionGroup
              key={item?.ID}
              // onAccordionPress={() => setExpanded(item?.categoryId)}
            >
              <List.Accordion
                title={item.category}
                id={item.ID}
                expanded={false}
                rippleColor={'#FFFFFF'}
                style={{backgroundColor: '#FFFFFF'}}
                titleStyle={{
                  fontFamily: FONTS.robotoMedium,
                  fontSize: 18,
                  margin: 0,
                  padding: 0,
                }}>
                <View style={styles.accordianContent}>
                  {item.SUBCATEGORY.map(item => (
                    <CategoryFilterInnerContaner
                      key={item.SUBCATGID}
                      item={item}
                      isSelected={selectedSubCats.includes(item?.SUBCATGID)}
                      handleCheckPress={handleCheckPress}
                    />
                  ))}
                </View>
              </List.Accordion>
            </List.AccordionGroup>
          </View>
        ))}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
  },
  filterContainer: {
    flex: 1,
    borderTopWidth: 1,
    borderColor: '#F8F7FA',
    flexDirection: 'row',
  },
  containerLeft: {
    paddingLeft: SIZES.paddingX,
    gap: 20,
    borderRightWidth: 1,
    borderColor: COLORS.dullBg,
    paddingRight: 10,
    paddingTop: 20,
  },
  containerRight: {
    flexGrow: 1,
  },
  tabBtnActive: {
    width: 100,
    backgroundColor: COLORS.primary,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
  },
  tabTextActive: {
    color: '#FFFFFF',
    marginLeft: 15,
    fontFamily: FONTS.robotoLight,
  },
  tabBtnInActive: {
    width: 100,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
  },
  tabTextInActive: {
    color: COLORS.primaryText,
    marginLeft: 15,
    fontFamily: FONTS.robotoLight,
  },
  bottomBtnContainer: {
    flexDirection: 'row',
    gap: 20,
    paddingHorizontal: SIZES.paddingX,
    paddingVertical: SIZES.paddingY,
  },
  priceFilterCotainer: {
    gap: 20,
    paddingHorizontal: SIZES.paddingX,
    paddingVertical: SIZES.paddingY,
  },
  priceText: {
    color: COLORS.dullText,
    fontFamily: FONTS.robotoLight,
    fontSize: 17,
  },
  accordianContent: {
    paddingHorizontal: 10,
    marginTop: -8,
    paddingBottom: 10,
  },
  accordianChild: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: 10,
  },
  accordianText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 15,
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
    width: '60%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    paddingVertical: 8,
    margin: 10,
  },
  clearFilterText: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.primary,
  },
});
