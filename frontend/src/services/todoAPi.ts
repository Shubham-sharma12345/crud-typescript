// src/services/todoApi.ts
import axios from "axios";

const todoAPI = axios.create({
  baseURL: "http://localhost:5000/todos",
});

export default todoAPI;
