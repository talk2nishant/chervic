import apiClient from "./instance";

export const getTasks = async () => {
  const response = await apiClient.get("/todos?_limit=10"); 
  return response.data;
};

export const getTaskById = async (id) => {
  const response = await apiClient.get(`/todos/${id}`); 
  return response.data;
};

export const createTask = async (taskData) => {
  const response = await apiClient.post("/todos", taskData); 
  return response.data;
};

export const updateTask = async (id, taskData) => {
  const response = await apiClient.patch(`/todos/${id}`, taskData); 
  return response.data;
};

export const deleteTask = async (id) => {
  const response = await apiClient.delete(`/todos/${id}`); 
  return response.data;
};