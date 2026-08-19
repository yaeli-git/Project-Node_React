import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchCart = createAsyncThunk('cart/fetchCart', async () => {
  const token = localStorage.getItem("token");
  const res = await axios.get("http://localhost:5001/api/ShoppingCart", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
});

export const addToCart = createAsyncThunk('cart/addToCart', async ({ productId, count }, thunkAPI) => {
  const token = localStorage.getItem("token");
  const state = thunkAPI.getState();
  const existingItem = state.cart.items.find(item =>
    item.productId._id === productId._id || item.productId === productId
  );

  if (existingItem) {
    const newCount = existingItem.count + count;

    if (newCount <= 0) {
      await axios.delete(`http://localhost:5001/api/ShoppingCart/${existingItem._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } else {

      await axios.put(`http://localhost:5001/api/ShoppingCart/${existingItem._id}`, { count }, {
        headers: { Authorization: `Bearer ${token}` },
      });
    }
  } else {

    await axios.post("http://localhost:5001/api/ShoppingCart", {
      productId: typeof productId === 'object' ? productId._id : productId,
      price: 1, // שימי לב! כאן צריך לשים מחיר אמיתי
      count
    }, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  const res = await axios.get("http://localhost:5001/api/ShoppingCart", {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
});

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    status: 'idle',
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = 'succeeded';
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = 'succeeded';
      });
  }
});

export default cartSlice.reducer;
