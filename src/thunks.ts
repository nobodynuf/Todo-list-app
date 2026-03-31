import axios from 'axios';
import { loadingStarted, loadingComplete, loadingFailed } from './loadingSlice';
import { todosUpdated } from './todoSlice';

export const loadTodos = ()=> async(dispatch) => {
  try {
    dispatch(loadingStarted());
    const response = await axios.get('api/todos');
    const todos = response.data;
    console.log(todos);
    dispatch(loadingComplete(todos));

  } catch (error) {
    loadingFailed(error);
  }
};

export const createTodo = (newTodoText) => async(dispatch, getState)  => {
  try {
    const response = await axios.post('/api/todos', {text: newTodoText});
    const newTodo = response.data;
    const updatedTodos = getState().todos.value.concat(newTodo);
    dispatch(todosUpdated(updatedTodos));

  } catch (error) {
    console.log(error);
  }
};

export const deleteTodo = (todoId) => async(dispatch, getState)=>{
  try {
    await axios.delete('/api/todos/' + todoId);
    const updatedTodos = getState().todos.value.filter(t=>t.id !== todoId);
    dispatch(todosUpdated(updatedTodos));

  } catch (error) {
    console.log(error);
  }
};

export const markTodoAsCompleted = (todoId)=> async(dispatch, getState) => {
    try {
    const response = await axios.put('/api/todos/' + todoId, {isCompleted: true});
    const updatedData = response.data;
    const updatedTodos = getState().todos.value.filter(t => t.id !== todoId).concat(updatedData);
    dispatch(todosUpdated(updatedTodos));

  } catch (error) {
    console.log(error);
  }
}