import axios from 'axios'

const BASE_URL = 'https://mock-api.bootcamp.respondeai.com.br/api/v2/trackit'

export const api = axios.create({ baseURL: BASE_URL })

export const signUp = (data) =>
  api.post('/auth/sign-up', data)

export const login = (data) =>
  api.post('/auth/login', data)

export const getHabits = (token) =>
  api.get('/habits', { headers: { Authorization: `Bearer ${token}` } })

export const createHabit = (data, token) =>
  api.post('/habits', data, { headers: { Authorization: `Bearer ${token}` } })

export const deleteHabit = (id, token) =>
  api.delete(`/habits/${id}`, { headers: { Authorization: `Bearer ${token}` } })

export const getTodayHabits = (token) =>
  api.get('/habits/today', { headers: { Authorization: `Bearer ${token}` } })

export const checkHabit = (id, token) =>
  api.post(`/habits/${id}/check`, {}, { headers: { Authorization: `Bearer ${token}` } })

export const uncheckHabit = (id, token) =>
  api.post(`/habits/${id}/uncheck`, {}, { headers: { Authorization: `Bearer ${token}` } })