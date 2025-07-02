import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  usuarioId: null,
  userName: '',
  userEmail: '',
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
