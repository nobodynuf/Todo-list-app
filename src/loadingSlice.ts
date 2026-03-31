import { createSlice } from "@reduxjs/toolkit";

  
  
export const loadingSliceDefinition = {
  name: 'loading',
  initialState: {
    value: {
      completed: true,
      sucessful: false
    }
  },
  reducers: {
    loadingStarted: (state)=>{ 
      state.value.completed = false; 
    },
    loadingComplete:  (state)=> { 
      state.value.completed = true;
      state.value.sucessful = true;
    },
    loadingFailed: (state)=> { 
      state.value.completed = true;
      state.value.sucessful = false;
    }
  }
};
export const loadingSlice = createSlice(loadingSliceDefinition);

export const { loadingComplete, loadingFailed, loadingStarted } = loadingSlice.actions;
