import {useRoute} from '@react-navigation/native';
import React from 'react';
import {View} from 'react-native';
import {WebView} from 'react-native-webview';

const TrackOrder = () => {
  const route = useRoute();
  const url = route.params.url;

  return (
    <View style={{backgroundColor: 'red', flex: 1}}>
      <WebView source={{uri: url}} style={{flex: 1}} />
    </View>
  );
};

export default TrackOrder;
