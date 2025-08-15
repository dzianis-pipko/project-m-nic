import { Colors, Fonts } from '@/constants/constants'
import { StyleSheet, Text, View } from 'react-native'

interface NotificationItemProp {
	date: string
	title: string
	desc: string
}

export const NotificationItem = ({ date, title, desc }: NotificationItemProp) => {
	return (
		<View style={styles.notify}>
			<View style={styles.head}>
				<Text style={styles.date}>{date}</Text>
				<Text style={styles.title}>{title}</Text>
			</View>
			<Text style={styles.content}>{desc}</Text>
		</View>
	)
}

const styles = StyleSheet.create({
	notify: {
		paddingBottom: 12,
		marginBottom: 12,
		gap: 8,
	},
	head: {
		gap: 4,
	},
	date: {
		fontFamily: Fonts.regular,
		fontSize: Fonts.f14,
		// fontWeight: '400',
		fontStyle: 'normal',
		lineHeight: 18,
		color: Colors.grayscaleBlack,
	},
	title: {
		fontFamily: Fonts.bold,
		fontSize: Fonts.f16,
		// fontWeight: '700',
		fontStyle: 'normal',
		lineHeight: 20,
		color: Colors.grayscaleBlack,
	},
	content: {
		fontFamily: Fonts.regular,
		fontSize: Fonts.f14,
		// fontWeight: '400',
		fontStyle: 'normal',
		lineHeight: 18,
		color: Colors.grayscale,
	},
})