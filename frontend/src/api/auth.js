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

export const loginUser = async (email, password) => {
  try {
    const response = await apiClient.post("/Auth/login", { email, password });
    return response.data;
  } catch (error) {

    if (error.response) {
      throw error.response.data;
    } else {
      throw { success: false,  user: null, token: null, error: error?.response?.data?.error || "Server Error"  };
    }
  }
};

export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

};