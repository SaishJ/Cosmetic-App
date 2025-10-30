import {View, Text, ScrollView, StyleSheet, RefreshControl} from 'react-native';
import React, {useState, useEffect, useCallback} from 'react';
import TopTabs from '../../components/TopTabs';
import {COLORS, SIZES} from '../../theme/theme';
import OrderCard from '../../components/cards/OrderCard';
import apis from '../../axios/apis';
import {useQuery} from '@tanstack/react-query';
import CustomLoader from '../../components/CustomLoader';
import NoDataAvl from '../../components/NoDataAvl';
import {useFocusEffect} from '@react-navigation/native';

const MyOrders = () => {
  const [currentScreen, setCurrentScreen] = useState('pending');
  const [refreshing, setRefreshing] = useState(false);

  const {
    data: allOrders,
    isLoading: orderLoading,
    refetch: refetchOrder,
  } = useQuery({
    queryKey: ['orders', currentScreen],
    queryFn: () => {
      switch (currentScreen) {
        case 'pending':
          return apis.getPendingOrders();
        case 'complete':
          return apis.getCompletedOrders();
        case 'cancelled':
          return apis.getCancelledOrders();
        default:
          break;
      }
    },
  });

  useFocusEffect(
    useCallback(() => {
      refetchOrder();
    }, []),
  );

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetchOrder();
    setRefreshing(false);
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{flexGrow: 1}}
      contentContainerStyle={{flexGrow: 1}}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          tintColor={COLORS.primary}
          titleColor={COLORS.primary}
          onRefresh={handleRefresh}
          colors={[COLORS.primary]}
        />
      }>
      <View style={styles.parentContainer}>
        <TopTabs
          valueOne={'pending'}
          valueTwo={'complete'}
          valueThree={'cancelled'}
          titleOne={'Pending'}
          titleTwo={'Completed'}
          titleThree={'Cancelled'}
          currentValue={currentScreen}
          handleChangeValue={setCurrentScreen}
        />
        {orderLoading ? (
          <CustomLoader />
        ) : !orderLoading && allOrders?.data[0]?.result !== 0 ? (
          <View style={styles.orderCardContainer}>
            {allOrders?.data?.map(_order => {
              return <OrderCard data={_order} />;
            })}
          </View>
        ) : (
          <NoDataAvl label={'No Orders Found'} />
        )}
      </View>
    </ScrollView>
  );
};

export default MyOrders;

const styles = StyleSheet.create({
  parentContainer: {
    flexGrow: 1,
    paddingVertical: 20,
    paddingHorizontal: SIZES.paddingX,
  },
  orderCardContainer: {
    gap: 15,
    paddingVertical: 20,
  },
});
