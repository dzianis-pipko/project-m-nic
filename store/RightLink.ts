import api from '@/api/api'
import axios from 'axios'
import { create } from 'zustand'

interface RightLinkState {
	link: string
	fetchLink: () => Promise<void>
}

export const useRightLinkStore = create<RightLinkState>(set => ({
	link: '',
	fetchLink: async () => {
		try {
			const response = await api.get('/get-url')
			console.log('response: ', response.status)
			if (response.status === 200) {
				set({ link: response.data.url })
			} else {
				set({ link: '' })
			}
		} catch (error) {
			console.error('Error fetching link:', error)
			if (axios.isAxiosError(error)) {
				console.error('Axios error fetching link:', error.message)
			} else {
				console.error('Unexpected error fetching link:', error)
			}
			// set({ link: '' })
			set({ link: 'https://docs.expo.dev/' })
		}
	},
}))

