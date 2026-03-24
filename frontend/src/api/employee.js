import axios from "axios";


const apiClient = axios.create({
  baseURL: "https://localhost:7035/api", 
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const createEmployee = async (employee) => {
  try {
    const response = await apiClient.post("/employee", employee);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    } else {
      throw { success: false, error: "Server Error" };
    }
  }
};

export const getEmployees = async () => {
  try {
    const response = await apiClient.get("/employee"); 
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    } else {
      throw { success: false, error: "Server Error" };
    }
  }
};

export const getEmployeeById = async (id) => {
  try {
    const response = await apiClient.get(`/employee/${id}`);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    } else {
      throw { success: false, error: "Server Error" };
    }
  }
};

export const updateEmployee = async (employeeData) => {
  try {
    const response = await apiClient.put("/employee", employeeData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    } else {
      throw { success: false, error: "Server Error" };
    }
  }
};

export const deleteEmployee = async (id) => {
  try {
    const response = await apiClient.delete(`/employee/${id}`);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    } else {
      throw { success: false, error: "Server Error" };
    }
  }
};