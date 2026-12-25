import axios from 'axios'

/**
 * Shared Axios client preconfigured for the .NET Web API backend
 * using HttpOnly cookie-based authentication.
 */
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://localhost:7118',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})
