import { useNotificationsStore } from '@/store/Notifications'
import { Notify } from './types'

export const newNotification = () => {
	const newNotification = {
		id: Math.random(),
		date: new Date().toISOString(),
		title: 'Посылки через СДЭК временно недоступны',
		desc: 'В приложение есть ссылка на актуальный сайт, ориентируйтесь на статусы, чтобы определить доступность на текущий момент. В приложение есть ссылка на актуальный сайт, ориентируйтесь на статусы, чтобы определить доступность на текущий момент',
	}
    return newNotification;
}
