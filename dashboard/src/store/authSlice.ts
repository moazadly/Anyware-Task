import { createSlice } from "@reduxjs/toolkit";

// قراءة الحالة الأولية من localStorage
const storedAuth = localStorage.getItem("authState");
const initialState: AuthState = storedAuth
  ? JSON.parse(storedAuth)
  : { loggedIn: false };

export interface AuthState {
  loggedIn: boolean;
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state) => {
      state.loggedIn = true;
      localStorage.setItem("authState", JSON.stringify(state));
    },
    logout: (state) => {
      state.loggedIn = false;
      localStorage.setItem("authState", JSON.stringify(state));
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
