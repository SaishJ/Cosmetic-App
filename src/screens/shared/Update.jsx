import {
  View,
  Text,
  StyleSheet,
  Image,
  Platform,
  Linking,
  ScrollView,
  Dimensions
} from 'react-native';
import React from 'react';
import {FONTS, SIZES} from '../../theme/theme';
import ContainedButton from '../../components/buttons/ContainedButton';
import IMAGES from '../../assets/images/images';
import {SafeAreaView} from 'react-native-safe-area-context';

const Update = ({updateText}) => {
  const {OS} = Platform;
  const windowWidth = Dimensions.get('window').width

  const handleUpdatePress = () => {
    if (OS === 'ios') {
      Linking.openURL('https://apps.apple.com/gb/app/shills/id6504487777');
    } else {
      Linking.openURL(
        'https://play.google.com/store/apps/details?id=com.shills',
      );
    }
  };

  return (
    <SafeAreaView style={{flexGrow: 1}}>
      <ScrollView
        style={styles.parentContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}>
        <View style={styles.subContainer}>
          <Image
            source={IMAGES.update}
            style={{width: 350, height: 350}}
            resizeMode="stretch"
          />
          <Text style={styles.updateText}>{updateText}</Text>
        </View>
        <ContainedButton
          title={'UPDATE NOW !'}
          additionalBtnStyles={{width: '100%', marginVertical: 20}}
          onPress={handleUpdatePress}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Update;

const styles = StyleSheet.create({
  parentContainer: {
    flexGrow: 1,
    paddingHorizontal: SIZES.paddingX,
    backgroundColor: '#FFF',
  },
  subContainer: {
    alignItems: 'center',
    marginTop: 20,
    flexGrow: 1,
  },
  //   mainText:{
  //     fontSize:30,
  //     fontFamily:FONTS.montserratSemiBold,
  //     textAlign:'center',
  //     paddingHorizontal
  //   },
  updateText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 20,
    textAlign: 'center',
  },
});
