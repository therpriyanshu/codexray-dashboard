import axios from "axios";

const API_BASE = "http://localhost:5000";

export const login = (username, password) =>
  axios.post(`${API_BASE}/auth/login`, { username, password });

export const getSummary = (token) =>
  axios.get(`${API_BASE}/report/summary`, {
    headers: { Authorization: `Bearer ${token}` },
  });
