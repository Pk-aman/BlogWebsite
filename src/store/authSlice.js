import { createSlice } from "@reduxjs/toolkit";

export const initialState = {
  status: false,
  userData: null,
  posts: [],
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      console.log("status", state.status);
      state.status = true;
      state.userData = action.payload.userData;
    },

    logout: (state) => {
      state.status = false;
      state.userData = null;
      state.posts = [];
    },

    addPost: (state, action) => {
      if (Array.isArray(action.payload)) {
        state.posts = action.payload;
      } else {
        state.posts.push(action.payload);
      }
    },
  },
});

export const { login, logout, addPost } = authSlice.actions;

export default authSlice.reducer;
