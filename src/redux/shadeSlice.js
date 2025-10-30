import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  productData: {code: '', price: ''},
  selectedShades: [],
  totalPrice: 0,
  totalQuantity: 0,
};

export const shadeSlice = createSlice({
  name: 'shades',
  initialState,
  reducers: {
    setProductData: (state, action) => {
      state.productData = action.payload;
    },
    setSelectedShades: (state, action) => {
      const {prd_code, quantity} = action.payload;
      const isAllReadyPresent = state.selectedShades.some(
        item => item?.prd_code == prd_code,
      );
      if (isAllReadyPresent) {
        if (isAllReadyPresent && quantity === 0) {
          state.selectedShades = state.selectedShades.filter(
            item => item?.prd_code !== prd_code,
          );
        } else {
          state.selectedShades = state.selectedShades.map(item => {
            if (item?.prd_code === prd_code) {
              return action.payload;
            } else {
              return item;
            }
          });
        }
      } else {
        state.selectedShades = [...state.selectedShades, action.payload];
      }
      const totalQuantity = state.selectedShades.reduce((acc, curr) => {
        return (acc = acc + parseInt(curr.quantity));
      }, 0);
      state.totalQuantity = totalQuantity;
      state.totalPrice = totalQuantity * state.productData.price;
    },

    setSingleShade: (state, action) => {
      state.selectedShades = [...action.payload];
      state.totalQuantity = 1;
    },
    changeShadeQuantity: (state, action) => {
      state.totalQuantity = action.payload;
    },
    resetShades: (state, action) => {
      state.selectedShades = [];
      state.totalPrice = 0;
      state.totalQuantity = 0;
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  setProductData,
  setSelectedShades,
  resetShades,
  changeShadeQuantity,
  setSingleShade,
} = shadeSlice.actions;

export default shadeSlice.reducer;
