import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  Image,
  FlatList,
  TouchableOpacity,
  Animated,
  Pressable,
  BackHandler,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import ContainedButton from '../../components/buttons/ContainedButton';
import ImageCarousel from '../../components/ImageCarousel';
import {AirbnbRating} from 'react-native-ratings';
import IMAGES from '../../assets/images/images';
import {List, ProgressBar} from 'react-native-paper';
import TextField from '../../components/inputs/TextField';
import FeatherIcon from 'react-native-vector-icons/Feather';
import ReviewCard from '../../components/cards/ReviewCard';
import ProductCard from '../../components/cards/ProductCard';
import SCREENS from '../../navigator/screens';
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import apis from '../../axios/apis';
import {generateRatingSummary} from '../../utils/utils';
import CustomLoader from '../../components/CustomLoader';
import Toast from 'react-native-toast-message';
import * as yup from 'yup';
import ErrorIcon from 'react-native-vector-icons/Ionicons';
import {useFormik} from 'formik';
import useErrorHandler from '../../hooks/useErrorHandler';
import {resetShades, setProductData} from '../../redux/shadeSlice';
import {useDispatch, useSelector} from 'react-redux';
import {ExpandingDot} from 'react-native-animated-pagination-dots';
import ImageView from 'react-native-image-viewing';
import StackHeader from '../../components/headers/StackHeader';
import Icon from 'react-native-vector-icons/Entypo';
import FastImage from 'react-native-fast-image';
import Entypo from 'react-native-vector-icons/Entypo';

const PlusIcon = () => {
  return (
    <View style={styles.iconContainer}>
      <Icon name="plus" color="#FF6C86" size={16} />
    </View>
  );
};

const MinusIcon = () => {
  return (
    <View style={styles.iconContainer}>
      <Icon name="minus" color="#FF6C86" size={16} />
    </View>
  );
};

const PDPScreen = ({navigation, route}) => {
  const windoWidth = Dimensions.get('window').width;
  const scrollX = React.useRef(new Animated.Value(0)).current;
  const [bannerImageArray, setBannerImageArray] = useState(['']);
  const [ratingSummary, setRatingSummary] = useState({});
  const [isFavourite, setIsFavourite] = useState(false);
  const [imgVisible, setImgVisible] = useState({index: 0, state: false});
  const queryClient = useQueryClient();
  const {prdId} = route.params;
  const dispatch = useDispatch();
  const {handleError} = useErrorHandler();
  const {isGuestUser, authType} = useSelector(state => state.auth);
  const [expandedId, setExpandedId] = useState('1');
  const [page, setPage] = useState(1);
  const [allShades, setAllShades] = useState();
  const [totalProducts, setTotalProducts] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState('');
  const [selectIndex, setSelectIndex] = useState(0);

  const {data: productDetail, isLoading: productLoading} = useQuery({
    queryKey: ['productDetail', prdId],
    queryFn: () => apis.getProductDetails(prdId),
  });

  const {data: recomendedProducts, isLoading: recomendedProductsLoading} =
    useQuery({
      queryKey: ['recommendation', productDetail?.data[0]?.prdId],
      queryFn: () =>
        apis.getRecomendations({
          subCatId: productDetail?.data[0]?.subcatgid,
          prdId: prdId,
        }),
      enabled: productDetail?.data[0]?.subcatgid ? true : false,
    });

  const {data: ratings, isLoading: ratingsLoading} = useQuery({
    queryKey: ['ratings', prdId],
    queryFn: () => apis.getProductRating(prdId),
  });

  const {
    data: reviews,
    isSuccess: resviewsSuccess,
    isLoading: reviewsLoading,
  } = useQuery({
    queryKey: ['reviews', prdId],
    queryFn: () => apis.getProductReview(prdId),
  });

  const {
    data: allShadesdata,
    isFetching,
    isLoading: isAllShadesLoading,
  } = useQuery({
    queryKey: ['allShadePDP', productDetail?.data[0]?.PRD_CODE, page, ''],
    queryFn: () =>
      apis.getAllShades(productDetail?.data[0]?.PRD_CODE, page, '', 10),
    enabled: productDetail ? true : false,
  });

  const handleSelectVatiantPress = () => {
    if (!productDetail?.data[0]?.clbal && productDetail?.data[0]?.clbal <= 0) {
      return Toast.show({type: 'error', text1: 'Product is not in stock'});
    }
    dispatch(resetShades());
    dispatch(
      setProductData({
        code: productDetail?.data[0]?.PRD_CODE,
        price: productDetail?.data[0]?.salrate,
      }),
    );
    navigation.navigate(SCREENS.selectShade, {
      minOrderQnty: parseInt(productDetail?.data[0]?.moq || '1'),
    });
  };

  const handleAddToCartSuccess = ([response]) => {
    if (response.result == 1) {
      queryClient.invalidateQueries({queryKey: ['cart']});
      return Toast.show({
        type: 'success',
        text1: 'Product added to cart successfully',
      });
    }
    return Toast.show({
      type: 'error',
      text1: response?.message,
    });
  };

  const handleReviewSuccess = ([response]) => {
    if (response.result == 1) {
      queryClient.invalidateQueries({queryKey: ['reviews']});
      formik.resetForm();
      return Toast.show({
        type: 'success',
        text1: 'Review added successfully',
      });
    }
    return Toast.show({
      type: 'error',
      text1: response?.message,
    });
  };

  const handleAddToCartPress = item => {
    if (!productDetail?.data[0]?.clbal && productDetail?.data[0]?.clbal <= 0) {
      return Toast.show({type: 'error', text1: 'Product is not in stock'});
    }

    const cartItems = queryClient.getQueryData(['cart'])?.data;
    if (cartItems?.some(_item => _item.PRD_CODE === item?.PRD_CODE)) {
      return Toast.show({text1: 'Item already present in cart', type: 'error'});
    }

    const payload = {
      prd_code: item?.varcnt ? selectedVariant : item?.PRD_CODE,
      quantity: authType === '1' ? (item?.moq == 0 ? 1 : item?.moq) : 1,
      rate: item?.salrate,
    };
    return addToCartMutation(payload);
  };

  const createBannerArray = async () => {
    try {
      let tempArray = productDetail?.data[0];
      const tempImages = [];
      if (tempArray?.imgyesno) {
        tempImages.push({uri: tempArray?.image});
      }
      if (tempArray?.imgyesno2) {
        tempImages.push({uri: tempArray?.image2});
      }
      if (tempArray?.imgyesno3) {
        tempImages.push({uri: tempArray?.image3});
      }
      setBannerImageArray(tempImages);
    } catch (error) {
      console.log(error);
    }
  };

  const updateBannerArray = index => {
    try {
      let tempArray = allShades[index];
      const tempImages = [];
      if (tempArray?.VIMGYESNO === 'True') {
        tempImages.push({uri: tempArray?.VIMAGE});
      }
      if (tempArray?.VIMGYESNO2 === 'True') {
        tempImages.push({uri: tempArray?.VIMAGE2});
      }
      if (tempArray?.VIMGYESNO3 === 'True') {
        tempImages.push({uri: tempArray?.VIMAGE3});
      }
      setBannerImageArray(tempImages);
    } catch (error) {
      console.log(error);
    }
  };

  const handleViewAllReview = () => {
    let params = {
      prdName: productDetail?.data[0]?.PRD_NAME,
      prdImg: productDetail?.data[0]?.image,
      prdCode: productDetail?.data[0]?.PRD_CODE,
      prdRate: productDetail?.data[0]?.salrate,
    };

    navigation.navigate(SCREENS.allReviews, params);
  };

  const {mutate: addToCartMutation, isPending: addToCartPending} = useMutation({
    mutationKey: ['addToCart'],
    mutationFn: payload => apis.addToCart(payload),
    onSuccess: ({data}) => handleAddToCartSuccess(data),
    onError: error => handleError(error),
  });

  const {mutate: reviewMutation, isPending: reviewPending} = useMutation({
    mutationKey: ['submitReview'],
    mutationFn: payload => apis.submitReview(payload),
    onSuccess: ({data}) => handleReviewSuccess(data),
    onError: error => handleError(error),
  });

  const validationSchema = () =>
    yup.object({
      name: yup
        .string()
        .min(3, 'Name must be atleast 2 characters long')
        .required('Name is required'),
      email: yup.string().email().required('Email is required'),
      review: yup
        .string()
        .min(10, 'Review must be atleast 10 characters long')
        .required('Review is required'),
      moneyrate: yup.number(),
      durrate: yup.number(),
      delspeedrate: yup.number(),
      rating: yup.number().required('Overall rating is required'),
    });

  const formik = useFormik({
    enableReinitialize: true,
    validationSchema,
    initialValues: {
      prd_code: prdId,
      rating: null,
      review: '',
      name: '',
      email: '',
      moneyrate: 0,
      durrate: 0,
      delspeedrate: 0,
    },
    onSubmit: values => {
      reviewMutation(values);
    },
  });

  useEffect(() => {
    if (allShadesdata?.data) {
      setAllShades(allShadesdata?.data);
      setTotalProducts(Math.ceil(allShadesdata?.data[0].TOTROWS / 10));
      setSelectedVariant(allShadesdata?.data[0].PRD_CODE);
    }
  }, [allShadesdata?.data]);

  useEffect(() => {
    if (productDetail?.data) {
      setIsFavourite(productDetail?.data[0]?.favprd);
      createBannerArray();
    }
  }, [productDetail?.data]);

  useEffect(() => {
    if (ratings?.data && ratings?.data[0]?.result !== 0) {
      let res = generateRatingSummary(ratings?.data[0]);
      setRatingSummary(res);
    }
  }, [ratings]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        handleBackPress();
        // Handle back button press
        return true;
      },
    );

    navigation.setOptions({
      header: ({navigation, route}) => (
        <StackHeader
          {...{navigation, route}}
          title={'Product Details'}
          onPressBack={handleBackPress}
        />
      ),
    });
    return () => {
      backHandler.remove();
    };
  }, []);

  const handleBackPress = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else if (route?.params?.cntType) {
      switch (route?.params?.cntType) {
        case 'newArrival':
          // navigation.replace(SCREENS.newArrival);
          navigation.replace('DrawerNavigator');
          break;
        default:
          navigation.replace('DrawerNavigator');
          break;
      }
    } else {
      navigation.replace('DrawerNavigator');
    }
  };

  if (productLoading) {
    return <CustomLoader />;
  }

  console.log(bannerImageArray);

  return (
    <View style={styles.parentContainer}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        <View>
          <FlatList
            data={bannerImageArray}
            keyExtractor={(item, i) => i}
            showsHorizontalScrollIndicator={false}
            onScroll={Animated.event(
              [{nativeEvent: {contentOffset: {x: scrollX}}}],
              {
                useNativeDriver: false,
              },
            )}
            pagingEnabled
            horizontal
            scrollEnabled
            decelerationRate={'normal'}
            scrollEventThrottle={16}
            renderItem={({item, index}) => {
              return (
                <Pressable onPress={() => setImgVisible({index, state: true})}>
                  <ImageCarousel
                    image={item}
                    isFavourite={isFavourite}
                    setIsFavourite={setIsFavourite}
                    product={productDetail?.data[0]}
                    isGuestUser={isGuestUser}
                    shareImage={bannerImageArray[0]?.uri}
                  />
                </Pressable>
              );
            }}
          />
          <ExpandingDot
            data={bannerImageArray}
            scrollX={scrollX}
            activeDotColor={COLORS.primary}
            inActiveDotColor={COLORS.dullText}
            expandingDotWidth={13}
            dotStyle={{
              height: 13,
              width: 13,
              borderRadius: 10,
            }}
            containerStyle={{
              bottom: 15,
              position: 'absolute',
              gap: 5,
            }}
          />
          <ImageView
            images={bannerImageArray}
            imageIndex={imgVisible?.index}
            visible={imgVisible.state}
            onRequestClose={() => setImgVisible(false)}
          />
        </View>
        <View style={styles.detailContainer}>
          <Text style={styles.title}>{productDetail?.data[0]?.PRD_NAME}</Text>
          <Text style={styles.subtitle}>
            {productDetail?.data[0]?.subcatg} ,{' '}
            {productDetail?.data[0]?.category}
          </Text>
          {reviews?.data[0]?.result !== 0 &&
            reviews?.data[0]?.result !== 255 && (
              <View style={styles.ratingContainer}>
                <AirbnbRating
                  count={5}
                  defaultRating={productDetail?.data[0]?.rating}
                  isDisabled={true}
                  showRating={false}
                  starImage={IMAGES.startIcon}
                  size={13}
                  ratingContainerStyle={{alignItems: 'flex-start'}}
                />
                <Text style={styles.reviewTitle}>
                  {reviews?.data?.length} Reviews
                </Text>
              </View>
            )}
          {/* <View style={styles.stockContainer}>
            {productDetail?.data[0]?.clbal > 0 ? (
              <View style={styles.stockTextContainer}>
                <Image source={IMAGES.inStockIcon} />
                <Text style={styles.stockText}>In Stock</Text>
              </View>
            ) : (
              <View style={styles.stockTextContainer}>
                <Image source={IMAGES.outStockIcon} />
                <Text style={styles.outStockText}>Out of Stock</Text>
              </View>
            )}
            {productDetail?.data[0]?.variant && (
              <Text style={styles.avlQuantity}>
                ({productDetail?.data[0]?.variant?.length} pcs)
              </Text>
            )}
          </View> */}
          <View style={styles.priceContaniner}>
            <Text style={styles.priceText}>
              ₹{productDetail?.data[0]?.salrate}
            </Text>
            <Text style={styles.stricePrice}>
              ₹{productDetail?.data[0]?.mrp}
            </Text>
            <Text style={styles.discountText}>
              {productDetail?.data[0]?.discperc}% OFF
            </Text>
          </View>
          <View style={styles.variantContainer}>
            {productDetail?.data[0]?.varcnt ? (
              <Text style={styles.variantText}>
                {`Available in ${productDetail?.data[0]?.varcnt || 1} variants`}
              </Text>
            ) : null}
            {productDetail?.data[0]?.varcnt > 0 && (
              <View style={styles.paginationContainer}>
                <Text style={styles.paginationText}>
                  Shades {page}-10 of {!isAllShadesLoading && totalProducts}
                </Text>
                <View
                  style={{flexDirection: 'row', alignItems: 'center', gap: 4}}>
                  <TouchableOpacity
                    onPress={() => setPage(p => Math.max(p - 1, 1))}
                    disabled={page === 1}>
                    <View style={styles.arrowContainer}>
                      <Entypo
                        name="chevron-small-left"
                        size={28}
                        color={page === 1 ? '#FF6C86' : '#FF6C86'}
                        activeOpacity={0.7}
                      />
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() =>
                      setPage(p =>
                        Math.min(
                          p + 1,
                          Math.ceil(allShadesdata?.data[0].TOTROWS / 10),
                        ),
                      )
                    }
                    disabled={page >= allShadesdata?.data[0].TOTROWS}>
                    <View style={styles.arrowContainer}>
                      <Entypo
                        name="chevron-small-right"
                        size={28}
                        color="#FF6C86"
                      />
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            {/* <Text style={styles.specificationHead}>Product Specifications</Text> */}
          </View>
          {/* all shades */}
          {isAllShadesLoading ? (
            <CustomLoader />
          ) : (
            productDetail?.data[0]?.varcnt > 0 &&
            allShades?.length && (
              <View
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <FlatList
                  data={allShades}
                  numColumns={4}
                  keyExtractor={item => item?.PRD_CODE}
                  renderItem={({item, index}) => {
                    return (
                      <View
                        style={{
                          alignItems: 'center',
                          margin: 2,
                          // borderLeftWidth: 2,
                          // borderRightWidth: 2,
                          width: 88,
                        }}>
                        <TouchableOpacity
                          onPress={() => {
                            setSelectedVariant(item?.PRD_CODE);
                            setSelectIndex(index);
                            updateBannerArray(index);
                          }}
                          activeOpacity={0.7}>
                          <FastImage
                            source={{uri: item?.VIMAGE}}
                            style={[
                              styles.shadeImage,
                              {
                                borderWidth: 2,
                                borderColor:
                                  selectedVariant === item?.PRD_CODE
                                    ? '#FF6C86'
                                    : '#fff',
                                borderRadius: 8,
                              },
                            ]}
                          />
                          <Text style={styles.shadeText} numberOfLines={2}>
                            {item?.PRD_CODE}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    );
                  }}
                />
              </View>
            )
          )}

          {/* Description, How to User, Reviews Accordion */}
          <View>
            {productDetail?.data[0]?.PRDDESC && (
              <View style={styles.accordionContainer}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() =>
                    expandedId == 1 ? setExpandedId(null) : setExpandedId(1)
                  }
                  style={[
                    styles.accordionHeader,
                    {borderBottomWidth: expandedId == 1 ? 1 : 0},
                  ]}>
                  <Text style={styles.header}>
                    <Text style={styles.titleStyle}>Description</Text>
                  </Text>
                  {expandedId == 1 ? <MinusIcon /> : <PlusIcon />}
                </TouchableOpacity>
                {expandedId == 1 && (
                  <View style={styles.accordionContent}>
                    <Text style={styles.useText}>
                      {productDetail?.data[0]?.PRDDESC}
                    </Text>
                    <View style={styles.specificationContainer}>
                      <Text style={styles.specificationText}>
                        Brand Name : {productDetail?.data[0]?.BRAND}
                      </Text>
                      <Text style={styles.specificationText}>
                        Product Name: {productDetail?.data[0]?.PRD_NAME}
                      </Text>
                      {productDetail?.data[0]?.skintype && (
                        <Text style={styles.specificationText}>
                          Skin Type: Normal
                        </Text>
                      )}
                      {productDetail?.data[0]?.skintone && (
                        <Text style={styles.specificationText}>
                          Skin Tone: All
                        </Text>
                      )}
                      {productDetail?.data[0]?.color && (
                        <Text style={styles.specificationText}>
                          Color: {productDetail?.data[0]?.color}
                        </Text>
                      )}
                      {productDetail?.data[0]?.itemform && (
                        <Text style={styles.specificationText}>
                          Item Form: {productDetail?.data[0]?.itemform}
                        </Text>
                      )}
                      {productDetail?.data[0]?.finishtype && (
                        <Text style={styles.specificationText}>
                          Finish Type: {productDetail?.data[0]?.finishtype}
                        </Text>
                      )}
                    </View>
                  </View>
                )}
              </View>
            )}
            {productDetail?.data[0]?.howtouse && (
              <View style={styles.accordionContainer}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() =>
                    expandedId == 2 ? setExpandedId(null) : setExpandedId(2)
                  }
                  style={[
                    styles.accordionHeader,
                    {borderBottomWidth: expandedId == 2 ? 1 : 0},
                  ]}>
                  <Text style={styles.header}>
                    <Text style={styles.titleStyle}>How to Use</Text>
                  </Text>
                  {expandedId == 2 ? <MinusIcon /> : <PlusIcon />}
                </TouchableOpacity>
                {expandedId == 2 && (
                  <View style={styles.accordionContent}>
                    <Text style={styles.useText}>
                      {productDetail?.data[0]?.howtouse}
                    </Text>
                  </View>
                )}
              </View>
            )}

            <View style={styles.accordionContainer}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() =>
                  expandedId == 3 ? setExpandedId(null) : setExpandedId(3)
                }
                style={[styles.accordionHeader, {borderBottomWidth: 1}]}>
                <Text style={styles.header}>
                  <Text style={styles.titleStyle}>Reviews</Text>
                </Text>
                {expandedId == 3 ? <MinusIcon /> : <PlusIcon />}
              </TouchableOpacity>
              {expandedId == 3 &&
                (ratings?.data[0]?.result !== 0 ? (
                  <View style={styles.accordionContent}>
                    <View style={styles.ratingsContainer}>
                      <AirbnbRating
                        count={5}
                        defaultRating={ratingSummary?.averageRating}
                        isDisabled={true}
                        showRating={false}
                        size={13}
                      />
                      <Text style={styles.reveiwRatingText}>
                        {ratingSummary?.totalRatings} Reviews
                      </Text>
                    </View>
                    <View style={styles.ratingProgressContainer}>
                      {ratingSummary?.allRatings?.map(item => {
                        return (
                          <View
                            style={styles.ratingChildContainer}
                            key={item.id}>
                            <AirbnbRating
                              count={5}
                              defaultRating={item.rating}
                              isDisabled={true}
                              showRating={false}
                              starImage={IMAGES.startIcon}
                              size={13}
                              ratingContainerStyle={{alignItems: 'flex-start'}}
                            />
                            <View style={{flex: 1}}>
                              <ProgressBar
                                progress={item.percentage / 100}
                                style={{
                                  borderRadius: 10,
                                  backgroundColor: 'rgba(217,217,217,0.4)',
                                }}
                                fillStyle={{borderRadius: 10}}
                              />
                            </View>
                            <Text style={styles.numOfRatings}>
                              {item.numOfRatings}
                            </Text>
                          </View>
                        );
                      })}
                    </View>
                    <View style={styles.userReviewContainer}>
                      {[reviews?.data[0], reviews?.data[1]].map(item => (
                        <ReviewCard
                          key={item?.ID}
                          author={item?.NAME}
                          rating={item?.RATING}
                          description={item?.REVIEW}
                          images={item?.images}
                          postedOn={item?.postingDate}
                        />
                      ))}
                      <TouchableOpacity
                        style={styles.viewMoreBtn}
                        onPress={handleViewAllReview}>
                        <Text style={styles.viewMoreText}>
                          View more reviews
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ) : (
                  <View style={styles.noReviewsContainer}>
                    <Text style={styles.noReviewsText}>
                      No Reviews for this product
                    </Text>
                  </View>
                ))}
            </View>
          </View>

          {/* {productDetail?.data[0]?.PRDDESC && (
            <View style={styles.description}>
              <Text style={styles.descHeading}>Description</Text>
              <Text style={styles.descText}>
                {productDetail?.data[0]?.PRDDESC}
              </Text>
            </View>
          )} */}
          {/* {productDetail?.data[0]?.howtouse && (
            <View style={styles.useContainer}>
              <Text style={styles.useHeading}>How to use:</Text>
              <Text style={styles.useText}>
                {productDetail?.data[0]?.howtouse}
              </Text>
            </View>
          )} */}
        </View>
        {/* {ratings?.data[0]?.result !== 0 && (
          <View style={styles.reviewParentContainer}>
            <View>
              <Text style={styles.reveiwText}>Customer Reviews</Text>
              <AirbnbRating
                count={5}
                defaultRating={ratingSummary?.averageRating}
                isDisabled={true}
                showRating={false}
                size={13}
              />
              <Text style={styles.reveiwRatingText}>
                {ratingSummary?.totalRatings} Reviews
              </Text>
            </View>
            <View style={styles.ratingProgressContainer}>
              {ratingSummary?.allRatings?.map(item => {
                return (
                  <View style={styles.ratingChildContainer} key={item.id}>
                    <AirbnbRating
                      count={5}
                      defaultRating={item.rating}
                      isDisabled={true}
                      showRating={false}
                      starImage={IMAGES.startIcon}
                      size={13}
                      ratingContainerStyle={{alignItems: 'flex-start'}}
                    />
                    <View style={{flex: 1}}>
                      <ProgressBar
                        progress={item.percentage / 100}
                        style={{
                          borderRadius: 10,
                          backgroundColor: 'rgba(217,217,217,0.4)',
                        }}
                        fillStyle={{borderRadius: 10}}
                      />
                    </View>
                    <Text style={styles.numOfRatings}>{item.numOfRatings}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        )} */}
        {/* {!isGuestUser && (
          <View style={styles.submitReviewParent}>
            <Text style={styles.submitReviewText}>Submit a review</Text>
            <View style={styles.giveRatingContainer}>
              <Text style={styles.ratingText}>Overall rating *</Text>
              <AirbnbRating
                count={5}
                defaultRating={0}
                // isDisabled={true}
                onFinishRating={_rating => {
                  formik.setFieldValue('rating', _rating);
                }}
                starImage={IMAGES.startIcon}
                showRating={false}
                size={13}
                ratingContainerStyle={{alignItems: 'flex-start'}}
              />
            </View>
            {formik?.errors?.rating && formik.touched.rating ? (
              <View style={styles.errorStyle}>
                <ErrorIcon
                  name="alert-circle-outline"
                  color={'red'}
                  size={13}
                />
                <Text style={styles.errorText}>{formik?.errors.rating}</Text>
              </View>
            ) : null}
            <View style={styles.giveRatingContainer}>
              <Text style={styles.ratingText}>Value for money</Text>
              <AirbnbRating
                count={5}
                defaultRating={0}
                onFinishRating={_rating => {
                  formik.setFieldValue('moneyrate', _rating);
                }}
                // isDisabled={true}
                showRating={false}
                size={13}
                starImage={IMAGES.startIcon}
                ratingContainerStyle={{alignItems: 'flex-start'}}
              />
            </View>
            <View style={styles.giveRatingContainer}>
              <Text style={styles.ratingText}>Durability</Text>
              <AirbnbRating
                count={5}
                defaultRating={0}
                // isDisabled={true}
                onFinishRating={_rating => {
                  formik.setFieldValue('durrate', _rating);
                }}
                showRating={false}
                starImage={IMAGES.startIcon}
                size={13}
                ratingContainerStyle={{alignItems: 'flex-start'}}
              />
            </View>
            <View style={styles.giveRatingContainer}>
              <Text style={styles.ratingText}>Delivery Speed</Text>
              <AirbnbRating
                count={5}
                defaultRating={0}
                onFinishRating={_rating => {
                  formik.setFieldValue('delspeedrate', _rating);
                }}
                // isDisabled={true}
                showRating={false}
                starImage={IMAGES.startIcon}
                size={13}
                ratingContainerStyle={{alignItems: 'flex-start'}}
              />
            </View>
            <View style={styles.reviewForm}>
              <TextField
                title={'Write your review'}
                multiline={true}
                rows={5}
                name={'review'}
                formik={formik}
              />
              <TextField
                title={'Name *'}
                placeholder={'Enter First Name'}
                name={'name'}
                formik={formik}
              />
              <TextField
                title={'Email *'}
                placeholder={'Enter Email'}
                name={'email'}
                formik={formik}
                keyboardType={'email-address'}
                autoCapitalize="none"
              />
              <View style={styles.reviewBtnContainer}>
                <ContainedButton
                  title={'Submit Review'}
                  additionalBtnStyles={{width: '50%'}}
                  onPress={formik.handleSubmit}
                  loading={reviewPending}
                />
                <TouchableOpacity style={styles.attachFileBtn}>
                <Icon name="attachment" color={COLORS.primary} size={15} />
                <Text style={styles.attachFileText}>Attach files</Text>
              </TouchableOpacity>
              </View>
            </View>
          </View>
        )} */}
        {/* {reviews?.data[0]?.result !== 0 && (
          <View style={styles.userReviewContainer}>
            {[reviews?.data[0], reviews?.data[1]].map(item => (
              <ReviewCard
                key={item?.ID}
                author={item?.NAME}
                rating={item?.RATING}
                description={item?.REVIEW}
                images={item?.images}
                postedOn={item?.postingDate}
              />
            ))}
            <TouchableOpacity
              style={styles.viewMoreBtn}
              onPress={handleViewAllReview}>
              <Text style={styles.viewMoreText}>View more reviews</Text>
            </TouchableOpacity>
          </View>
        )} */}
        {recomendedProducts?.data[0]?.result !== 0 && (
          <View style={styles.recommendationContainer}>
            <Text style={styles.recommendedText}>Recommended</Text>
            <FlatList
              data={recomendedProducts?.data}
              renderItem={({item}) => {
                return (
                  <ProductCard
                    item={item}
                    additionalParentContainerStyles={{width: windoWidth / 2.11}}
                  />
                );
              }}
              keyExtractor={item => item.id}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{paddingHorizontal: 9}}
            />
          </View>
        )}
      </ScrollView>
      {!isGuestUser && (
        <View style={styles.btnContianer}>
          {productDetail?.data[0]?.clbal <= 0 ? (
            <TouchableOpacity
              style={styles.notifyBtn}
              activeOpacity={SIZES.activeOpacity}>
              {/* <FeatherIcon name="bell" color="#FFFFFF" size={15} /> */}
              <Text style={styles.notifyText}>Coming Soon</Text>
              {/* <Text style={styles.notifyText}>Notify me</Text> */}
            </TouchableOpacity>
          ) : (
            // : productDetail?.data[0]?.varcnt ? (
            //   <ContainedButton
            //     title={'More Colors'}
            //     onPress={handleSelectVatiantPress}
            //   />
            // )
            <ContainedButton
              title={'Add To Cart'}
              loading={addToCartPending}
              onPress={() => handleAddToCartPress(productDetail?.data[0])}
            />
          )}
        </View>
      )}
    </View>
  );
};

export default PDPScreen;

const styles = StyleSheet.create({
  parentContainer: {
    flex: 1,
  },
  btnContianer: {
    paddingVertical: 20,
    paddingHorizontal: 10,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 15,
    },
    shadowOpacity: 0.24,
    shadowRadius: 16.41,
    elevation: 20,
    backgroundColor: '#FFFFFF',
  },
  scrollContainer: {
    flex: 1,
    paddingBottom: 20,
  },
  detailContainer: {
    // paddingHorizontal: SIZES.paddingX,
    marginVertical: 20,
    gap: 5,
  },
  title: {
    fontFamily: FONTS.robotoLight,
    fontSize: 20,
    paddingHorizontal: SIZES.paddingX,
  },
  subtitle: {
    fontFamily: FONTS.robotoLight,
    fontSize: 13,
    paddingHorizontal: SIZES.paddingX,
  },
  rateandSubContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stockContainer: {
    flexDirection: 'row',
    gap: 7,
    alignItems: 'center',
  },
  stockTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  stockText: {
    color: '#25CF7E',
    gap: 10,
    fontFamily: FONTS.robotoLight,
  },
  outStockText: {
    gap: 10,
    color: 'red',
    fontFamily: FONTS.robotoLight,
  },
  priceContaniner: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 12,
    marginVertical: 5,
    paddingHorizontal: SIZES.paddingX,
  },
  priceText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 20,
  },
  stricePrice: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.dullText,
    fontSize: 16,
    textDecorationLine: 'line-through',
    textDecorationColor: COLORS.dullText,
  },
  avlQuantity: {
    color: 'black',
    marginHorizontal: 0,
  },
  variantContainer: {
    paddingHorizontal: SIZES.paddingX,
    marginBottom: 5,
    gap: 10,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  variantText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 15,
  },
  specificationHead: {fontFamily: FONTS.robotoLight, fontSize: 15},
  specificationContainer: {
    gap: 3,
    marginTop: 5,
  },
  specificationText: {
    color: '#858D97',
    fontFamily: FONTS.robotoLight,
    fontSize: 13,
  },
  descHeading: {
    fontFamily: FONTS.robotoLight,
    marginVertical: 10,
    fontSize: 15,
  },
  descText: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.dullText,
    fontSize: 13,
    lineHeight: 18,
  },
  useContainer: {
    marginTop: 15,
    gap: 5,
  },
  useHeading: {
    fontFamily: FONTS.robotoBold,
    color: COLORS.dullText,
  },
  useText: {
    fontFamily: FONTS.robotoLight,
    color: COLORS.dullText,
    fontSize: 13,
    lineHeight: 18,
  },
  reviewParentContainer: {
    paddingHorizontal: SIZES.paddingX,
    paddingTop: 10,
  },
  reveiwText: {
    fontFamily: FONTS.robotoMedium,
    textAlign: 'center',
    fontSize: 17,
    marginBottom: 7,
  },
  reveiwRatingText: {
    textAlign: 'center',
    marginVertical: 7,
    fontFamily: FONTS.robotoLight,
  },
  ratingProgressContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '85%',
  },
  ratingChildContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  numOfRatings: {
    fontFamily: FONTS.robotoLight,
    fontSize: 10,
  },
  customerImage: {
    width: 90,
    height: 90,
    backgroundColor: 'grey',
  },
  customerPhotoText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 15,
    paddingHorizontal: SIZES.paddingX,
  },
  photoContainer: {
    marginVertical: 15,
    gap: 10,
  },
  photoFlatlistStyle: {
    paddingHorizontal: SIZES.paddingX,
  },
  submitReviewParent: {
    paddingHorizontal: SIZES.paddingX,
    paddingTop: 15,
  },
  submitReviewText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 16,
    marginBottom: 10,
  },
  giveRatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 1,
  },
  ratingText: {
    fontSize: 13,
    width: 100,
    fontFamily: FONTS.robotoLight,
  },
  reviewForm: {
    gap: 15,
    marginVertical: 20,
  },
  reviewBtnContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  attachFileBtn: {
    // flex: 1,
    height: 45,
    borderRadius: 100,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 1,
  },
  attachFileText: {
    color: COLORS.primary,
    fontFamily: FONTS.robotoLight,
  },
  userReviewContainer: {
    paddingHorizontal: 5,
  },
  viewMoreBtn: {
    marginTop: 10,
    // backgroundColor:'red',
    paddingVertical: 5,
    width: 150,
  },
  viewMoreText: {
    color: COLORS.primary,
    fontFamily: FONTS.robotoMedium,
  },
  recommendationContainer: {
    paddingVertical: 20,
    gap: 5,
  },
  recommendedText: {
    paddingHorizontal: SIZES.paddingX,
    fontSize: 15,
    fontFamily: FONTS.robotoMedium,
  },
  notifyBtn: {
    backgroundColor: '#FF6C86',
    height: 45,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: ' #a9102b',

    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4.59,
    elevation: 5,
    flexDirection: 'row',
    gap: 5,
  },
  notifyText: {
    color: '#FFFFFF',
    fontFamily: FONTS.robotoLight,
  },
  errorStyle: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
  },
  errorText: {
    color: COLORS.error,
    fontSize: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 5,
    paddingHorizontal: SIZES.paddingX,
  },
  discountText: {
    color: '#66D97F',
    fontFamily: FONTS.robotoLight,
    fontSize: 16,
  },
  reviewTitle: {
    fontFamily: FONTS.robotoLight,
    color: '#858D97',
    fontSize: 14,
  },
  iconContainer: {
    width: 35,
    height: 35,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFE9ED',
    borderRadius: 10,
  },
  accordionContainer: {
    backgroundColor: '#FFFFFF',
  },
  accordionHeader: {
    borderTopWidth: 1,
    borderColor: '#00000040',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: SIZES.paddingX,
  },
  titleStyle: {
    fontFamily: FONTS.robotoLight,
    color: '#2D2C2C',
    fontSize: 16,
  },
  accordionContent: {
    paddingTop: 8,
    paddingBottom: 10,
    paddingHorizontal: SIZES.paddingX,
  },
  ratingsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  noReviewsContainer: {
    marginVertical: 15,
    padding: 5,
    paddingHorizontal: SIZES.paddingX,
  },
  noReviewsText: {
    fontFamily: FONTS.robotoLight,
    fontSize: 14,
    color: COLORS.dullText,
  },
  shadeImage: {
    width: 85,
    aspectRatio: 1,
    resizeMode: 'cover',
    borderRadius: 10,
  },
  shadeText: {
    fontFamily: FONTS.robotoLight,
    color: '#2D2C2C',
    fontSize: 12,
    // width: '70%',
    textAlign: 'center',
  },
  arrowContainer: {
    width: 35,
    height: 35,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFE9ED',
    borderRadius: 50,
  },
  paginationText: {
    color: '#667080',
    fontSize: 12,
  },
  paginationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
});
