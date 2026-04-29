import axios from 'axios'

axios.get('https://jsonplaceholder.typicode.com/posts')
  .then((res) => {
    console.log(res.data)
  })

  .catch((err) => {
    console.log(err)
  })


  axios.post("https://api.example.com/login", {
  email: "test@gmail.com",
  password: "123456"
})
.then(res => console.log(res.data))
.catch(err => console.log(err));

import { useEffect } from "react";
import axios from "axios";

function App() {
  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => console.log(res.data));
  }, []);

  return <h1>Check Console</h1>;
}


axios.interceptors.request.use(
  (config) => {
    config.headers.Authorization = "Bearer myToken";
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


axios.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response.status === 401) {
      console.log("Unauthorized - redirect to login");
    }
    return Promise.reject(error);
  }
);

// api.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://api.myapp.com"
});

// Request interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response.status === 401) {
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default api;