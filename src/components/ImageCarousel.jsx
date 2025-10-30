import {
  View,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import {COLORS, SIZES} from '../theme/theme';
import Icon from 'react-native-vector-icons/AntDesign';
import {useMutation, useQueryClient} from '@tanstack/react-query';
import apis from '../axios/apis';
import Share from 'react-native-share';
import RNFetchBlob from 'rn-fetch-blob';
import {shareToApp} from '../utils/utils';

const window = Dimensions.get('window');

const ImageCarousel = ({
  image,
  isFavourite,
  setIsFavourite,
  product,
  isGuestUser,
  shareImage,
}) => {
  const queryClient = useQueryClient();

  const handleSuccess = ([response]) => {
    queryClient.invalidateQueries({queryKey: ['wishlist']});
    // queryClient.invalidateQueries({queryKey:['products',product?.subcatgid]})
  };

  const {mutate: wishlistMutate} = useMutation({
    mutationKey: ['addWishlist'],
    mutationFn: payload => apis.addToWishlist(payload),
    onSuccess: ({data}) => handleSuccess(data),
  });

  const handleHeartPress = () => {
    wishlistMutate({type: isFavourite ? 0 : 1, prdId: product?.PRD_CODE});
    setIsFavourite(!isFavourite);
  };

  // const handleSharePress = async () => {
  //   try {
  //     let message = `Product name : ${product?.PRD_NAME} \nDescription : ${product?.PRDDESC} `;
  //     if (!image) {
  //       return Share.open({
  //         message: message,
  //       });
  //     }
  //     const resp = await RNFetchBlob.config({fileCache: true}).fetch(
  //       'GET',
  //       image,
  //     );
  //     const filePath = resp.path();
  //     const base64Data = await resp.readFile('base64');
  //     const base64ImageData = `data:image/png;base64,` + base64Data;
  //     RNFetchBlob.fs.unlink(filePath);
  //     RNFetchBlob.fs.unlink(image);
  //     Share.open({
  //       message: message,
  //       url: base64ImageData,
  //     });
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  const onSharePress = () => {
    const fileUrl = shareImage;
    const type = `image/png`;
    shareToApp(fileUrl, type, {
      message: `Product Name : ${product?.PRD_NAME}\nCategory : ${product?.category}\nSub Category : ${product?.subcatg}\nPrice: ${product?.salrate}`,
    });
  };

  console.log(product);

  return (
    <View style={styles.parentContainer}>
      <Image source={image} resizeMode="contain" style={styles.imgStyle} />
      <View style={styles.iconContainer}>
        {!isGuestUser && (
          <TouchableOpacity
            activeOpacity={SIZES.activeOpacity}
            onPress={handleHeartPress}>
            {isFavourite ? (
              <Icon name="heart" color={COLORS.primary} size={25} />
            ) : (
              <Icon name="hearto" color={COLORS.primary} size={25} />
            )}
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={onSharePress}>
          <Icon name="sharealt" color={COLORS.primary} size={29} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ImageCarousel;

const styles = StyleSheet.create({
  parentContainer: {
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 10,
    justifyContent: 'center',
    width: window.width,
    aspectRatio: 1.1,
  },
  iconContainer: {
    position: 'absolute',
    top: 20,
    right: 20,
    gap: 30,
  },
  imgStyle: {
    width: '100%',
    height: '100%',
  },
});
