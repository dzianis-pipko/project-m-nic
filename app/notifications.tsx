import { NotificationItem } from '@/components/NotificationItem'
import { Colors, Fonts } from '@/constants/constants'
import { Notify } from '@/helpers/types'
import { useNotifications, useNotificationsStore } from '@/store/Notifications'
import { useFocusEffect } from 'expo-router'
import { useCallback } from 'react'
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native'


export default function NotificationScreen() {
	// const notifications = useNotifications()
	const { notifications, fetchNotifications, markAsRead } =
		useNotificationsStore()

	useFocusEffect(
		useCallback(() => {
			fetchNotifications()
			markAsRead()
		}, [fetchNotifications, markAsRead])
	)
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Уведомления</Text>
			<FlatList
				data={notifications}
				keyExtractor={(item: Notify) => item.id.toString()}
				renderItem={({ item }: { item: Notify }) => (
					<NotificationItem
						key={item.id}
						date={item.date}
						title={item.title}
						desc={item.desc}
					/>
				)}
			/>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		paddingVertical: 24,
		paddingHorizontal: 20,
		paddingBottom: 80,
		backgroundColor: Colors.background,
	},
	title: {
		fontFamily: Fonts.bold,
		fontSize: Fonts.f20,
		// fontWeight: '700',
		fontStyle: 'normal',
		lineHeight: 26,
		color: Colors.grayscaleBlack,
		marginBottom: 20,
	},
})
