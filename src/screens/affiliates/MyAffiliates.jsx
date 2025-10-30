import React, {useEffect, useState} from 'react';
import {useQuery} from '@tanstack/react-query';
import {
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {COLORS, SIZES} from '../../theme/theme';
import MyAffiliatesCard from '../../components/affiliates/MyAffiliatesCard';
import apis from '../../axios/apis';
import CustomLoader from '../../components/CustomLoader';
import {useSelector} from 'react-redux';
import NoDataAvl from '../../components/NoDataAvl';

export default function MyAffiliates({navigation}) {
  const [refreshing, setRefreshing] = useState(false);
  const {isInfluencer} = useSelector(state => state.auth);

  const {
    data: myAffiliatesData,
    isLoading: myAffiliatesLoading,
    refetch: myAffiliatesRefetch,
  } = useQuery({
    queryKey: ['myAffiliates'],
    queryFn: () => apis.getMyAffiliates(),
  });

  const handleRefresh = async () => {
    setRefreshing(true);
    await myAffiliatesRefetch();
    setRefreshing(false);
  };

  if (myAffiliatesLoading) {
    return <CustomLoader />;
  }
  return (
    <ScrollView
      style={styles.parentContainer}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          tintColor={COLORS.primary}
          titleColor={COLORS.primary}
          onRefresh={handleRefresh}
          colors={[COLORS.primary]}
        />
      }>
      <FlatList
        data={myAffiliatesData.data}
        renderItem={({item}) => <MyAffiliatesCard item={item} />}
        keyExtractor={item => item.id || item.COUPAN_CODE}
        ListEmptyComponent={() => <NoDataAvl label={'No Affiliates Found.'} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={<View style={{height: 14}} />}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
    paddingHorizontal: SIZES.paddingX,
    paddingVertical: SIZES.paddingY,
  },
});
