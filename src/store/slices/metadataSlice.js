import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  modules: [],
  currentModuleConfig: null, // Form fields, Table columns
  currentRecords: [],
};

const metadataSlice = createSlice({
  name: 'metadata',
  initialState,
  reducers: {
    setModules: (state, action) => {
      state.modules = action.payload;
    },
    setCurrentModuleConfig: (state, action) => {
      state.currentModuleConfig = action.payload;
    },
    setRecords: (state, action) => {
      state.currentRecords = action.payload;
    },
    addRecord: (state, action) => {
      state.currentRecords.push(action.payload);
    },
    clearModuleData: (state) => {
      state.currentModuleConfig = null;
      state.currentRecords = [];
    }
  }
});

export const { setModules, setCurrentModuleConfig, setRecords, addRecord, clearModuleData } = metadataSlice.actions;
export default metadataSlice.reducer;
