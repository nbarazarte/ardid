import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  usuarioId: localStorage.getItem("userId") || null,
  userName: localStorage.getItem("userName") || '',
  userEmail: localStorage.getItem("userEmail") || '',
};

export const plantillaSlice = createSlice({
  name: 'plantilla',
  initialState,
  reducers: {
    setUsuarioId: (state, action) => {
      state.usuarioId = action.payload;
    },

    setUserName: (state, action) => {
      state.userName = action.payload;
    },

    setUserEmail: (state, action) => {
      state.userEmail = action.payload;
    },
  },
});

export const { setUsuarioId, setUserName, setUserEmail } = plantillaSlice.actions;

export default plantillaSlice.reducer;
