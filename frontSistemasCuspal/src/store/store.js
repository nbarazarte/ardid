import { configureStore } from '@reduxjs/toolkit';
import plantillaReducer from './plantillaSlice';

export const store = configureStore({
    reducer: {
        plantilla: plantillaReducer,
    },
});
