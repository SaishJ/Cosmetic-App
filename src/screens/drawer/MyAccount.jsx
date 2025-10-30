import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Platform,
  Linking,
} from 'react-native';
import React, {useState, useCallback} from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import IMAGES from '../../assets/images/images';
import Icons from 'react-native-vector-icons/Octicons';
import SCREENS from '../../navigator/screens';
import {useSelector} from 'react-redux';
import {useMutation, useQueryClient} from '@tanstack/react-query';
import {useFocusEffect} from '@react-navigation/native';
import ImageCropPicker from 'react-native-image-crop-picker';
import apis from '../../axios/apis';
import Toast from 'react-native-toast-message';
import VersionInfo from 'react-native-version-info';

const profileArray = [
  {
    id: 1,
    icon: IMAGES.profileSmallIcon,
    title: 'Personal Details',
    onPress: SCREENS.personalDetails,
  },
  {
    id: 2,
    icon: IMAGES.businessCard,
    title: 'Business Details',
    onPress: SCREENS.businessDetails,
  },
  {
    id: 3,
    icon: IMAGES.addressIcon,
    title: 'Saved Address',
    onPress: SCREENS.savedAddress,
  },
];

const MyAccount = ({navigation}) => {
  const {authType} = useSelector(state => state.auth);
  const [userData, setUserData] = useState(null);
  const [profilePic, setProfilePic] = useState(null);

  const queryClient = useQueryClient();

  const {mutate} = useMutation({
    mutationKey: ['uploadProfilePic'],
    mutationFn: payload => apis.uploadProfilePic(payload),
    onSuccess: ({data}) => {
      if (data[0]?.result === 1) {
        queryClient.invalidateQueries({queryKey: ['userDetails']});
        return Toast.show({
          type: 'success',
          text1: 'Image uploaded successfully',
        });
      }
      setProfilePic({uri: userData[0]?.USERIMG});
      return Toast.show({type: 'error', text1: 'Something went wrong'});
    },
  });

  const handleImageUpload = async () => {
    const options = {
      mediaType: 'photo',
      includeBase64: false,
      maxHeight: 2000,
      maxWidth: 2000,
    };

    const selectedImage = await ImageCropPicker.openPicker({
      cropping: true,
      mediaType: 'photo',
      multiple: false,
      width: 300,
      height: 300,
    });

    if (!selectedImage) return;

    const formData = new FormData();
    const imageUri =
      Platform.OS === 'android'
        ? selectedImage?.path
        : selectedImage.path.replace('file://', '');

    let formContainet = {
      name: `${userData?.data[0]?.ID}-profileImage.jpg`,
      type: selectedImage?.mime,
      uri: imageUri,
    };

    formData.append('files', formContainet);
    setProfilePic({uri: selectedImage?.path});
    mutate(formData);
  };

  useFocusEffect(
    useCallback(() => {
      const tempData = queryClient.getQueryData(['userDetails']);
      setUserData(tempData);
      // if (tempData?.data[0]?.USERIMG) {
      setProfilePic({uri: tempData?.data[0]?.USERIMG + '?' + new Date()});
      // } else {
      //   setProfilePic(IMAGES.profileLargeIcon);
      // }
    }, []),
  );

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.parentContainer}>
        <View style={styles.profileContainer}>
          <View style={styles.imageParentContainer}>
            <Image
              source={profilePic}
              style={styles.profileImage}
              resizeMode="cover"
              onError={() => {
                setProfilePic(IMAGES.profileLargeIcon);
              }}
            />
            <TouchableOpacity
              style={styles.cameraContainer}
              activeOpacity={SIZES.activeOpacity}
              onPress={handleImageUpload}>
              <Image source={IMAGES.cameraIcon} />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>{userData?.data[0]?.USERNAME}</Text>
          <Text style={styles.userEmail}>{userData?.data[0]?.EMAIL}</Text>
        </View>
        <View style={styles.tabContainer}>
          {profileArray.map(item => {
            // if (authType === '0' && item.id === 2) return;
            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={SIZES.activeOpacity}
                onPress={() => navigation.navigate(item.onPress)}
                style={styles.containedTab}>
                <View style={styles.leftImg}>
                  <Image source={item.icon} />
                </View>
                <Text style={styles.tabText}>{item.title}</Text>
                <View style={styles.rightBtn}>
                  <Icons name="chevron-right" size={30} />
                </View>
              </TouchableOpacity>
            );
          })}
          <TouchableOpacity
            activeOpacity={SIZES.activeOpacity}
            onPress={() => Linking.openURL('https://accounts-shillsprofessional.web.app')}
            style={styles.containedTab}>
            <View style={styles.leftImg}>
              <Image source={IMAGES.deleteIcon} />
            </View>
            <Text style={styles.tabText}>Delete Account</Text>
            <View style={styles.rightBtn}>
              <Icons name="chevron-right" size={30} />
            </View>
          </TouchableOpacity>
        </View>
        <Text style={styles.versionText}>Version {VersionInfo.appVersion}</Text>
      </View>
    </ScrollView>
  );
};

export default MyAccount;

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: SIZES.paddingX,
    paddingVertical: SIZES.paddingY,
    gap: 40,
  },
  imageParentContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 120,
    height: 120,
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
    borderRadius: 100,
    backgroundColor: '#FFFFFF',
  },
  profileContainer: {
    alignItems: 'center',
  },
  userName: {
    fontFamily: FONTS.robotoMedium,
    fontSize: 16,
    marginTop: 10,
    marginBottom: 5,
  },
  userEmail: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.dullText,
  },
  profileImage: {
    borderRadius: 100,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cameraContainer: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
    padding: 7,
    borderRadius: 100,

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
  },
  tabContainer: {
    flex: 1,
    width: '100%',
    gap: 20,
  },
  containedTab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,
    elevation: 5,
    padding: 15,
    gap: 10,
  },
  leftImg: {
    alignItems: 'center',
    width: 40,
  },
  tabText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 16,
    flex: 1,
  },
  rightBtn: {
    // paddingLeft:02
  },
  versionText: {
    fontFamily: FONTS.robotoMedium,
  },
});
