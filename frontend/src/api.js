import axios from "axios";

// One Axios instance for every API call. It sends the session cookie too.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
  withCredentials: true
});

export default api;
