import axios from 'axios'

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://bible-api.com',
  timeout: 15000,
  headers: {
    Accept: 'application/json',
  },
  params: {
    translation: 'kjv',
  },
})
