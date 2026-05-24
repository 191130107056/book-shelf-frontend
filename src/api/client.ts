import axios from 'axios';
import toast from 'react-hot-toast';

const apiClient = axios.create({
  baseURL: 'http://127.0.0.1:8000', // Your Backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// The Interceptor: This runs every time you get a response from the server
apiClient.interceptors.response.use(
  (response) => response, // If successful, just return the data
  (error) => {
    // If there is an error, we handle it in ONE place
    const message = error.response?.data?.detail || "Connection to server failed";
    
    // Show a beautiful popup notification
    toast.error(typeof message === 'string' ? message : "Invalid data sent to server");
    
    return Promise.reject(error);
  }
);

export default apiClient;