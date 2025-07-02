import { configureStore } from '@reduxjs/toolkit';
import puntoCuentaReducer from './puntoCuentaSlice';

export const store = configureStore({
    reducer: {
        puntoCuenta: puntoCuentaReducer,
    },
});
