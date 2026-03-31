import { createSlice } from "@reduxjs/toolkit";
import { loadingComplete } from "./loadingSlice";

export const todoSlice = createSlice({
  name: 'todos',
  initialState: {
    value: [],
  },
  reducers: {
    todosUpdated: (state, action) => {
      const updatedTodos = action.payload;
      state.value = updatedTodos;
    }
  },
  extraReducers: (builder)=>{
    builder.addCase(
      loadingComplete, 
      (state, action)=>{state.value = action.payload });
  }
});

export const {  markTodoAsCompleted, deleteTodo, todosUpdated } = todoSlice.actions;
