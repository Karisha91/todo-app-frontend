import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';
const USERNAME = '123'; // or get from environment variables
const PASSWORD = '123'; // or get from environment variables

// Create basic auth token
const authToken = btoa(`${USERNAME}:${PASSWORD}`);

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Authorization': `Basic ${authToken}`,
    'Content-Type': 'application/json'
  }
});


// Todo API functions
export const getTodos = () => api.get('/todos');
export const createTodo = (todo) => api.post('/todos', todo);
export const updateTodo = (id, todo) => api.put(`/todos/${id}`, todo);
export const deleteTodo = (id) => api.delete(`/todos/${id}`);

export default {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
};