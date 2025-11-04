import axios from "axios";

const api = axios.create({
  baseURL: "https://69088c662d902d0651b0c9ba.mockapi.io/api/filmes",
});

export default api;
