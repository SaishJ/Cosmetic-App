import {
    View,
    Text,
    TouchableOpacity,
    Dimensions,
    StyleSheet,
  } from 'react-native';
  import React, {useState} from 'react';
  import {default as ExternalNetworkLogger} from 'react-native-network-logger';
  import {COLORS, FONTS, SIZES} from '../theme/theme';
  import { SafeAreaView } from 'react-native-safe-area-context';
  
  const windowWidth = Dimensions.get('window').width;
  const windowHeight = Dimensions.get('window').height;
  
  const NetworkLogger = () => {
    const [showLogger, setshowLogger] = useState(false);
    
  
    return (
      <SafeAreaView style={[styles.parentContainer,{height:showLogger?windowHeight:'auto',bottom:showLogger?0:50}]}>
        {showLogger && <ExternalNetworkLogger on />}
        <TouchableOpacity
          activeOpacity={SIZES.activeOpacity}
          style={styles.btn}
          onPress={() => setshowLogger(!showLogger)}>
          <Text style={styles.text}>Logs</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  };
  
  export default NetworkLogger;
  
  const styles = StyleSheet.create({
    parentContainer: {
      height: windowHeight,
      width: windowWidth,
      position: 'absolute',
      
    },
    btn: {
      backgroundColor: COLORS.primary,
      width: 40,
      aspectRatio: 1,
      borderRadius: 25,
      position: 'absolute',
      bottom: 80,
      right: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    text: {
      fontFamily: FONTS.robotoMedium,
      fontSize: 10.5,
      color: '#FFFFFF',
    },
  });
  