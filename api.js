import axios from 'axios';

// Get API base URL from the .env file
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Fetch all todos
export const getTodos = async () => {
  return apiClient.get('/todos');
};

// Create a new todo (🔥 fixed: use task_name instead of title)
export const createTodo = async (taskName) => {
  return apiClient.post('/todos', { task_name: taskName });
};

// Update todo completion status
export const updateTodoStatus = async (id, isComplete) => {
  return apiClient.put(`/todos/${id}`, { is_complete: isComplete });
};

// Delete todo (optional)
export const deleteTodo = (id) => apiClient.delete(`/todos/${id}`);
