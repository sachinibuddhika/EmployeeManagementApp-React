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


export const createDepartment = async (department) => {
  try {
    const response = await apiClient.post("/department", department);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    } else {
      throw { success: false, error: "Server Error" };
    }
  }
};

export const getDepartments = async () => {
  try {
    const response = await apiClient.get("/department"); 
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    } else {
      throw { success: false, error: "Server Error" };
    }
  }
};

export const getDepartmentById = async (id) => {
  try {
    const response = await apiClient.get(`/department/${id}`);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    } else {
      throw { success: false, error: "Server Error" };
    }
  }
};

export const updateDepartment = async (departmentData) => {
  try {
    const response = await apiClient.put("/department", departmentData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    } else {
      throw { success: false, error: "Server Error" };
    }
  }
};

export const deleteDepartment = async (id) => {
  try {
    const response = await apiClient.delete(`/department/${id}`);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    } else {
      throw { success: false, error: "Server Error" };
    }
  }
};
