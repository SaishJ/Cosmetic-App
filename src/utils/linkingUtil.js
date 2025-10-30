import SCREENS from '../navigator/screens';

export const linking = {
  prefixes: ['shills://'],
  config: {
    screens: {
      [SCREENS.productDetail]: 'products/detail/:cntType/:prdId',
    },
  },
};
