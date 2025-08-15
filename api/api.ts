import axios from 'axios'

const api = axios.create({
	baseURL: '...',
})

api.interceptors.request.use(
	config => {
        // Заголовки
		return config
	},
	error => {
		return Promise.reject(error)
	}
)

api.interceptors.response.use(
	response => {
		console.log('Response:', response.data)
		return response
	},
	error => {
		console.error('Error response:', error)
		return Promise.reject(error)
	}
)

export default api
