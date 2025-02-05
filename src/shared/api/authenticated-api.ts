import { apiUrl } from '../const/api'
import axios from 'axios'

import { authApi } from './auth-api'

export const axiosAuthInstance = axios.create({
	baseURL: apiUrl,
	headers: { 'Content-Type': 'application/json' }
})

axiosAuthInstance.interceptors.request.use(
	config => {
		const token = localStorage.getItem('accessToken')
		if (token) config.headers.Authorization = `Bearer ${token}`
		return config
	},
	error => Promise.reject(error)
)

axiosAuthInstance.interceptors.response.use(
	response => response,
	async error => {
		if (error.response.status === 401) {
			try {
				const { accessToken } = await authApi.refresh()
				localStorage.setItem('accessToken', accessToken)
				error.config.headers.Authorization = `Bearer ${accessToken}`
				return axiosAuthInstance.request(error.config)
			} catch (refreshError) {
				console.error('Refresh token failed:', refreshError)
				localStorage.removeItem('accessToken')
			}
		}
		return Promise.reject(error)
	}
)
