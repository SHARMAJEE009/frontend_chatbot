import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000/api'

export const postChat = (message) => axios.post(`${API_BASE}/chat/`, { message })
export const postTicket = (payload) => axios.post(`${API_BASE}/tickets/`, payload)


