import { axiosInstance } from './axios-instance'

export const authApi = {
	login: async (email: string, password: string) => {
		const { data } = await axiosInstance.post('/auth/login', { email, password })
		return data
	},
	refresh: async () => {
		const { data } = await axiosInstance.post('/auth/refresh')
		return data
	}
}
