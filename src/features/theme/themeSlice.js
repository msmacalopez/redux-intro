import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  mode: "light",
  version: "1",
};

const themeSlice = createSlice({
  name: "theme",
  initialState: initialState,

  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";
    },
    resetTheme: (state) => {
      state.mode = "light";
    },
    setTheme: (state, actions) => {
      state.mode = actions.payload;
    },
    setVersion: (state, actions) => {
      state.version = actions.payload;
    },
  },
});

const { actions, reducer } = themeSlice;

export const { toggleTheme, resetTheme, setTheme } = actions;
export default reducer;
