import { Axios } from "axios";

const BASE_URL = "http://localhost:8000";

const API = Axios.create({
  baseURL: BASE_URL,
});

export default API;