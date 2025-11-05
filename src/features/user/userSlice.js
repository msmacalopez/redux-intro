import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: {
    id: "",
    name: "name",
    email: "email",
    phone: "400000",
  },
};

const userSlice = createSlice({
  name: "user",
  initialState: initialState,

  reducers: {
    setUser: (state, actions) => {
      state.user = actions.payload;
    },
    updateUserName: (state, actions) => {
      state.user.name = actions.payload;
    },
    resetUser: (state) => {
      state.user = {
        id: "",
        name: "",
        email: "",
      };
    },
  },
});

const { actions, reducer } = userSlice;

export const { setUser, updateUserName, resetUser } = actions;
export default reducer;
