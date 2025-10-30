import React from 'react';
import {View, StyleSheet, FlatList, Dimensions} from 'react-native';
import {useQuery} from '@tanstack/react-query';
import apis from '../../axios/apis';
import Video from 'react-native-video';
import {Text} from 'react-native-paper';
import ProductCard from '../../components/cards/ProductCard';
import HomeProductCard from '../../components/cards/HomeProductCard';

const windowWidth = Dimensions.get('window').width;

const Featured = () => {
  const {data: featured, isLoading: featuredLoading} = useQuery({
    queryKey: ['featured'],
    queryFn: async () => apis.featured(),
  });

  return (
    <View style={styles.container}>
      <View style={styles.videoContainer}>
        <Video
          source={{uri: featured?.data[0]?.VIDEOLINK1}}
          autoplay={true}
          paused={false}
          repeat={true}
          muted={true}
          controls={false}
          style={styles.videoPlayer}
          resizeMode="cover"
          onError={(e) => console.log('Video Error:', e.nativeEvent)}
        />
      </View>
      <View style={styles.infoContainer}>
        <View style={styles.headingContainer}>
          <Text style={styles.title}>Get the Eye Look</Text>
          <Text style={styles.subTitle}>With Shills Professional</Text>
        </View>
        <Text style={styles.containerTitle}>{featured?.data[0]?.TITLE}</Text>
        <View style={styles.productContainer}>
          <FlatList
            data={featured?.data}
            renderItem={({item}) => (
              <HomeProductCard
                item={item}
                additionalParentContainerStyles={{width: windowWidth / 2.11}}
              />
            )}
            contentContainerStyle={{paddingHorizontal: 10}}
            keyExtractor={item => item.id}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
          />
        </View>
      </View>
    </View>
  );
};

export default Featured;

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    backgroundColor: '#FFE5EA',
    marginTop: 140,
  },
  videoContainer: {
    position: 'absolute',
    top: -135,
    width: '80%',
    alignSelf: 'center',
    borderRadius: 20,
    overflow: 'hidden',
  },
  videoPlayer: {
    width: '100%',
    height: 195,
  },
  infoContainer: {
    marginTop: 75,
    marginBottom: 20,
  },
  headingContainer: {
    alignItems: 'center',
    gap: 1,
  },
  title: {
    color: '#FF6C86',
    fontSize: 27,
    fontWeight: '700',
  },
  subTitle: {
    color: '#2D2C2C',
    fontSize: 16,
    fontWeight: "600"
  },
  containerTitle: {
    marginTop: 25,
    fontSize: 18,
    fontWeight: "500",
    textAlign: 'center',
  },
  productContainer: {
    marginTop: 8,
  },
});
