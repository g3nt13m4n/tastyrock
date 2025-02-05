import { apiUrl } from '../const/api'
import axios from 'axios'

export const axiosInstance = axios.create({
	baseURL: apiUrl,
	headers: { 'Content-Type': 'application/json' }
})
