import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import metadataReducer from './slices/metadataSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    metadata: metadataReducer,
    ui: uiReducer,
  },
});
