import api from '@/api/api';
import { notifications } from '@/helpers/data';
import { formatDate, formatDateToRussianLong } from '@/helpers/formatDate';
import { newNotification } from '@/helpers/newNotification';
import { Notify } from '@/helpers/types';
import { create } from 'zustand'

interface NotificationsState {
	notifications: Notify[]
	unreadCount: number
	fetchNotifications: () => Promise<void>
	markAsRead: () => void
	addNotification: (
		notification: Omit<Notify, 'read'> & { read?: boolean }
	) => void
	startAddingNotifications: () => void
}

export const useNotificationsStore = create<NotificationsState>()(set => ({
	notifications: notifications
		.map((notification: Notify) => ({
			...notification,
			date: formatDateToRussianLong(notification.date),
		}))
		.sort(
			(a: Notify, b: Notify) =>
				new Date(b.date).getTime() - new Date(a.date).getTime()
		),
	unreadCount: notifications.filter(n => !n.read).length,
	fetchNotifications: async () => {
		try {
			const response = await api.get('/notifications')
			// const sortedNotifications = response.data
			// 	.map((notification: Notify) => ({
			// 		...notification,
			// 		date: formatDateToRussianLong(notification.date),
			// 	}))
			// 	.sort(
			// 		(a: Notify, b: Notify) =>
			// 			new Date(b.date).getTime() - new Date(a.date).getTime()
			// 	)
			const sortedNotifications = notifications
				.map((notification: Notify) => ({
					...notification,
					date: formatDateToRussianLong(notification.date),
				}))
				.sort(
					(a: Notify, b: Notify) =>
						new Date(b.date).getTime() - new Date(a.date).getTime()
				)

			set({
				notifications: sortedNotifications,
				unreadCount: sortedNotifications.filter((n: Notify) => !n.read).length,
			})
		} catch (error) {
			console.error('Error fetching notifications:', error)
		}
	},
	markAsRead: () =>
		set(state => {
			const updatedNotifications = state.notifications.map(n => ({
				...n,
				read: true,
			}))
			return { notifications: updatedNotifications, unreadCount: 0 }
		}),
	addNotification: notification =>
		set(state => {
			const newNotification = {
				...notification,
				read: notification.read ?? false,
				date: formatDateToRussianLong(notification.date),
			}
			const updatedNotifications = [newNotification, ...state.notifications]
			return {
				notifications: updatedNotifications,
				unreadCount: state.unreadCount + (newNotification.read ? 0 : 1),
			}
		}),
	startAddingNotifications: () => {
		setInterval(() => {
			const notification: Omit<Notify, 'read'> & { read?: boolean } =
				newNotification()

			set(state => {
				const newNotification = {
					...notification,
					read: notification.read ?? false,
					date: formatDateToRussianLong(notification.date),
				}
				const updatedNotifications = [newNotification, ...state.notifications]
				return {
					notifications: updatedNotifications,
					unreadCount: state.unreadCount + (newNotification.read ? 0 : 1),
				}
			})
		}, 10000)
	},
}))

export const useNotifications = () => useNotificationsStore(state => state.notifications)
