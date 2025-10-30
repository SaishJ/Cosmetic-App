import axios from 'axios';
import {primeInstance, securedPrimeInstace} from './instance';

const apis = {};
// --------------------------------- Auth APIS ------------------------------------------------//

apis.loginUsingMobNo = payload =>
  primeInstance.post('auth/generateotp', payload);

apis.createAccount = payload => primeInstance.post('/Register', payload);

apis.verifyOtp = payload => primeInstance.post(`/auth/verifyOtp`, payload);

apis.resentOtp = payload => primeInstance.post('/auth/generateotp', payload);

apis.addBusinessDetails = paylaod =>
  securedPrimeInstace.post('/UpdateUser/UpdateDetails', paylaod);

apis.refreshToken = mobno => primeInstance.get(`/RefreshToken?mobno=${mobno}`);

// --------------------------------- USER APIS ------------------------------------------------//

apis.getUserDetails = () => securedPrimeInstace.get('/User/GetProfile');

apis.updatePersonalDetails = paylaod =>
  securedPrimeInstace.post('/UpdateUser/UpdatePersonal', paylaod);

apis.updateBusinessDetails = paylaod =>
  securedPrimeInstace.post('/UpdateUser/UpdateDetails', paylaod);

apis.uploadProfilePic = data =>
  securedPrimeInstace.post('/UpdateUser/UploadProfileImg', data, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

// --------------------------------- ADDRESS APIS ------------------------------------------------//

apis.getSavedAddress = () => securedPrimeInstace.get('/Address');

apis.addAddress = paylaod => securedPrimeInstace.post('/Address', paylaod);

apis.editAddress = (addressId, paylaod) =>
  securedPrimeInstace.put(`Address/${addressId}`, paylaod);

apis.deleteAddress = addressId =>
  securedPrimeInstace.delete(`/Address/${addressId}`);

// --------------------------------- MASTER APIS ------------------------------------------------//

apis.getAllCountries = () => primeInstance.get(`/Master/Country`);

apis.getAllStates = country =>
  primeInstance.get(`/Master/State?country=${country}`);

apis.getAllCities = state => primeInstance.get(`/Master/City?state=${state}`);

// --------------------------------- HOME APIS ------------------------------------------------//

apis.getHotSelling = ({
  sortBy,
  page,
  rows,
  priceLow = '',
  priceHigh = '',
  selectedSubCats = '',
  type = '',
}) =>
  securedPrimeInstace.get(
    `/Home/NewArrival?page=${page}&rows=${rows}&sortby=${sortBy}&pricelow=${priceLow}&priceupper=${priceHigh}&catgid=${selectedSubCats}&ordType=${type}`,
  );

apis.getBestDeals = ({
  sortBy,
  page,
  rows,
  priceLow = '',
  priceHigh = '',
  selectedSubCats = '',
  type = '',
}) =>
  securedPrimeInstace.get(
    `/Home/BestDeals?page=${page}&rows=${rows}&sortby=${sortBy}&pricelow=${priceLow}&priceupper=${priceHigh}&catgid=${selectedSubCats}&ordType=${type}`,
  );

apis.getLastViewed = ({
  sortBy,
  page,
  rows,
  priceLow = '',
  priceHigh = '',
  selectedSubCats = '',
  type = '',
}) =>
  securedPrimeInstace.get(
    `/Home/LastView?page=${page}&rows=${rows}&sortby=${
      sortBy == 'prd_code' ? 'LASTVIEWDATE DESC' : sortBy
    }&pricelow=${priceLow}&priceupper=${priceHigh}&catgid=${selectedSubCats}&ordType=${type}`,
  );

apis.getHomeBanner1 = () => securedPrimeInstace.get('/Home/Banner/1');
apis.getHomeBanner2 = () => securedPrimeInstace.get('/Home/Banner/2');
apis.getHomeBanner3 = () => securedPrimeInstace.get('/Home/Banner/3');

apis.newArrival = () =>
  securedPrimeInstace.get('/Home/NewArrival?ordType=4&page=1&rows=10');

apis.featured = () => securedPrimeInstace.get('/Home/Featured');

apis.getOffersOnProducts = (page, rows, sortBy, priceLow, priceHigh) =>
  securedPrimeInstace.get(
    `/Offers/Products?page=${page}&rows=${rows}&sortyby=${sortBy}&pricelow=${priceLow}&priceupper=${priceHigh}`,
  );

apis.spotlight = () => securedPrimeInstace.get('/Home/Spotlight');

// --------------------------------- CAT AND SUBCAT APIS ------------------------------------------------//

apis.getAllCategories = () => securedPrimeInstace.get('/Category');

apis.getSubCategories = catId => securedPrimeInstace.get(`/Category/${catId}`);

apis.getAllSubCategories = () => securedPrimeInstace.get(`/AllSubCatg`);

apis.getAllCatAndSubCat = () => securedPrimeInstace.get('/AllCategory');
// --------------------------------- PRODUCT APIS ------------------------------------------------//

apis.getAllProducts = ({
  subCatId,
  sortBy,
  page,
  rows,
  priceLow = '',
  priceHigh = '',
}) =>
  securedPrimeInstace.get(
    `/Products/${subCatId}?sortby=${sortBy}&page=${page}&rows=${rows}&pricelow=${priceLow}&priceupper=${priceHigh}`,
  );

apis.getProductDetails = prdId =>
  securedPrimeInstace.get(`/Products/Detail/${prdId}`);

apis.getRecomendations = ({subCatId, prdId}) =>
  securedPrimeInstace.get(
    `/Products/Recommend/${subCatId}/${prdId}?sortby=prd_code&page=1&rows=6`,
  );

apis.getProductRating = prdId => securedPrimeInstace.get(`/Review/${prdId}/0`);

apis.getProductReview = prdId => securedPrimeInstace.get(`/Review/${prdId}/1`);

apis.submitReview = payload => securedPrimeInstace.post(`/Review`, payload);

apis.getAllShades = (prdId, page, searchText = '', rows = 30) =>
  securedPrimeInstace.get(
    `/Products/Detail/Variant/${prdId}?page=${page}&rows=${rows}&searchtext=${searchText}`,
  );

apis.getBestSellerShades = (prdId, page, searchText = '') =>
  securedPrimeInstace.get(
    `/Products/Detail/BestSell/${prdId}?page=${page}&rows=30&searchtext=${searchText}`,
  );

// --------------------------------- WISHLIST APIS ------------------------------------------------//

apis.addToWishlist = ({type, prdId}) =>
  securedPrimeInstace.post(`/Favourite?fav=${type}&prd_code=${prdId}`);

apis.getWishlist = () => securedPrimeInstace.get(`/Favourite`);

// --------------------------------- CART APIS ------------------------------------------------//

apis.addToCart = payload => securedPrimeInstace.post(`/cart`, payload);

apis.addToCartMulti = payload =>
  securedPrimeInstace.post(`/cart/MultiCart`, payload);

apis.getCart = () => securedPrimeInstace.get(`/Cart`);

apis.removeFromCart = billNo => securedPrimeInstace.delete(`/Cart/${billNo}`);

apis.editCart = (billNo, payload) =>
  securedPrimeInstace.put(`/Cart/${billNo}`, payload);

apis.clearCart = () => securedPrimeInstace.delete('/Cart/');

apis.getCartSummary = () => securedPrimeInstace.get(`/Cart/Summary`);

apis.checkout = paylaod => securedPrimeInstace.post(`/Cart/Checkout`, paylaod);

apis.checkStatus = orderId =>
  securedPrimeInstace.get(`/Payment/ChkStatus/${orderId}`);

apis.cancelOrder = orderId =>
  securedPrimeInstace.get(`/Order/CancelOrder/${orderId}`);

// --------------------------------- SEARCH APIS ------------------------------------------------//

apis.getPendingOrders = () => securedPrimeInstace.get('/Order/Pending');

apis.getCompletedOrders = () => securedPrimeInstace.get('/Order/Completed');

apis.getCancelledOrders = () => securedPrimeInstace.get('/Order/Cancelled');

apis.getPendingOrderDetails = billNo =>
  securedPrimeInstace.get(`/Order/Pending/${billNo}`);

apis.getCompletedOrderDetails = billNo =>
  securedPrimeInstace.get(`/Order/Completed/${billNo}`);

apis.getCancelledOrderDetails = billNo =>
  securedPrimeInstace.get(`/Order/Cancelled/${billNo}`);

// --------------------------------- SEARCH APIS ------------------------------------------------//

apis.search = (page, rows, searchText) =>
  securedPrimeInstace.get(
    `/Products/9093?sortby=prd_code&page=${page}&rows=${rows}&searchtext=${searchText}`,
  );

apis.applyCoupan = coupanCode =>
  securedPrimeInstace.get(`/Coupan/${coupanCode}`);

apis.checkCouponNew = coupanCode =>
  securedPrimeInstace.get(`/Coupan/New/${coupanCode}`);

// --------------------------------- OFFERS APIS ------------------------------------------------//

apis.getOfferCats = () =>
  securedPrimeInstace.get(
    `/Offers/Category?page=1&rows=10&sortyby=&pricelow=&priceupper=`,
  );

apis.getOfferSubCats = () =>
  securedPrimeInstace.get(
    `/Offers/SubCategory?page=1&rows=10&sortyby=&pricelow=&priceupper=`,
  );

apis.getOfferProducts = () =>
  securedPrimeInstace.get(
    `/Offers/Products?page=1&rows=10&sortyby=&pricelow=&priceupper=`,
  );

// --------------------------------- Influencer APIS ------------------------------------------------//

apis.getMyAffiliates = () => securedPrimeInstace.get('/Coupan/Influencer');

// --------------------------------- DWB APIS ------------------------------------------------//

apis.getAppVersionInfo = appId =>
  axios.get(
    `https://notifications.dwebbox.com/api/v1/projects/apps/getAppVersion/${appId}`,
  );

export default apis;
