
import LogoSvg from '@/assets/icons/LogoSvg'
import LogoTextSvg from '@/assets/icons/LogoTextSvg'
import NotificationSvg from '@/assets/icons/NotificationSvg'
import { Colors, Fonts } from '@/constants/constants'
import { useNotificationsStore } from '@/store/Notifications'
import { Link } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'

export function Header() {
	const { unreadCount } = useNotificationsStore()
	
	return (
		<View style={styles.container}>
			<View style={styles.left}>
				<LogoSvg />
				<LogoTextSvg />
			</View>
			<Link href={'/notifications'}>
				<View style={styles.rght}>
					<NotificationSvg />
					{unreadCount ? (
						<View style={styles.notifyIndicate}>
							<Text style={styles.notifyIndicateCount}>{unreadCount}</Text>
						</View>
					) : null}
				</View>
			</Link>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		position: 'absolute',
		top: 0,
		right: 0,
		left: 0,
		width: '100%',
		// height: 32,
		paddingLeft: 20,
		paddingRight: 20,
		paddingTop: 20,
		justifyContent: 'space-between',
		flexDirection: 'row',
		alignItems: 'center',
		// backgroundColor: 'green',
		backgroundColor: Colors.background,
		zIndex: 9,
	},
	left: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 12,
	},
	rght: {
		position: 'relative',
	},
	notifyIndicate: {
		position: 'absolute',
		top: -3,
		right: -3,
		paddingRight: 2,
		paddingLeft: 2,
		minWidth: 14,
		height: 14,
		borderRadius: 24,
		backgroundColor: Colors.raspberry,
		justifyContent: 'center',
		alignItems: 'center',
	},
	notifyIndicateCount: {
		fontFamily: Fonts.medium,
		fontSize: Fonts.f10,
		fontWeight: '500',
		fontStyle: 'normal',
		lineHeight: 14,
		letterSpacing: 2,
		textAlign: 'center',
		color: Colors.background,
	},
})
