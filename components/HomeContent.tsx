import LogoSvg from '@/assets/icons/LogoSvg'
import LogoTextSvg from '@/assets/icons/LogoTextSvg'
import NotificationSvg from '@/assets/icons/NotificationSvg'
import { Link } from 'expo-router'
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { Fonts, Colors, Radius } from '../constants/constants'
import { Input } from './Input'
import { ExternalLink } from './ExternalLink'
import TelegramSvg from '@/assets/icons/TelegramSvg'
import * as Linking from 'expo-linking'
import { useRightLinkStore } from '@/store/RightLink'

export function HomeContent() {
	const { link } = useRightLinkStore();
	return (
		<View style={styles.container}>
			<View style={styles.mainSection}>
				<View style={[styles.mainImageWrap, link ? styles.mainImageWrapLinkActiveHeight : null]}>
					{link && (
						<Image
							source={require('@/assets/images/homeScreen/homePersoneActive.png')}
							style={styles.mainImageActive}
						/>
					)}
					{!link && (
						<Image
							source={require('@/assets/images/homeScreen/homePersoneNoActive.png')}
							style={styles.mainImageNoActive}
						/>
					)}
				</View>
				<View style={styles.mainInfoWrap}>
					<View style={styles.mainInfoTop}>
						<Text style={styles.mainInfoTopText}>Ссылка:</Text>
						<Text
							style={[
								styles.mainInfoTopTextIndicate,
								link ? styles.currentColor : styles.updatedColor,
							]}
						>
							{link ? 'актуальна' : 'обновляется'}
						</Text>
					</View>
					<View style={styles.mainInfoBottom}>
						<Text style={styles.mainInfoBottomText}>
							{link
								? 'Перейдите в магазин чтобы оформить заказ'
								: 'Обновим в течение 1 часа, зайдите в приложение позже'}
						</Text>
					</View>
				</View>
			</View>

			<View style={styles.buttonsSection}>
				<Input placeholder='https://...' />

				<TouchableOpacity
					style={styles.telegramLinkWrap}
					onPress={() =>
						Linking.openURL('https://docs.expo.dev/router/introduction')
					}
				>
					<View style={styles.telegramLink}>
						<TelegramSvg />
						<Text style={styles.telegramLinkText}>Telegram канал</Text>
					</View>
				</TouchableOpacity>

				<View style={styles.privacyPolicySection}>
					<Link href={'/privacy-policy'} style={styles.privacyPolicyLeft}>
						<Text style={styles.privacyPolicyLeftText}>
							Политика конфиденциальности
						</Text>
					</Link>

					<View style={styles.privacyPolicyRight}>
						<Text style={styles.privacyPolicyRightVercion}>Ver 1.0.1</Text>
					</View>
				</View>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		// backgroundColor: 'yellow',
		gap: 12,
		paddingRight: 20,
		paddingLeft: 20,
		paddingTop: 80,
		paddingBottom: 20,
	},
	mainSection: {
		gap: 16,
	},
	mainImageWrap: {
		width: '100%',
		height: 233,
		// height: 210,
		paddingBottom: 4,
		alignItems: 'center',
		justifyContent: 'center',
		// backgroundColor: 'green',
	},
	mainImageWrapLinkActiveHeight: {
		height: 210,
	},
	mainImageActive: {
		// width: 250,
		// height: 210,
		width: '100%',
		height: '100%',
		objectFit: 'contain',
	},
	mainImageNoActive: {
		// width: '100%',
		// maxWidth: 335,
		// height: 233,
		width: '100%',
		height: '100%',
		objectFit: 'contain',
	},

	mainInfoWrap: {
		gap: 4,
	},
	mainInfoTop: {
		width: '100%',
		flexDirection: 'row',
		justifyContent: 'center',
		gap: 4,
	},
	mainInfoTopText: {
		fontFamily: Fonts.medium,
		fontSize: Fonts.f16,
		// fontWeight: '500',
		fontStyle: 'normal',
		lineHeight: 20,
		color: Colors.grayscaleBlack,
	},
	mainInfoTopTextIndicate: {
		fontFamily: Fonts.medium,
		fontSize: Fonts.f16,
		// fontWeight: '500',
		fontStyle: 'normal',
		lineHeight: 20,
		color: Colors.grayscaleBlack,
	},
	currentColor: {
		color: Colors.green,
	},
	updatedColor: {
		color: Colors.raspberry,
	},

	mainInfoBottom: {
		minHeight: 36,
	},
	mainInfoBottomText: {
		fontFamily: Fonts.regular,
		fontSize: Fonts.f14,
		// fontWeight: '400',
		fontStyle: 'normal',
		lineHeight: 18,
		color: Colors.grayscale,
		textAlign: 'center',
	},

	buttonsSection: {},
	// =======================
	gh: {
		width: '100%',
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'center',
	},
	telegramLinkWrap: {
		width: '100%',
		height: 48,
		justifyContent: 'center',
		paddingHorizontal: 16,
		borderWidth: 2,
		borderStyle: 'solid',
		borderColor: Colors.grayscaleBorder,
		borderRadius: Radius.r12,
	},
	telegramLink: {
		width: '100%',
		height: 48,
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
		gap: 8,
	},
	telegramLinkText: {
		fontFamily: Fonts.regular,
		fontSize: Fonts.f16,
		// fontWeight: '400',
		fontStyle: 'normal',
		lineHeight: 20,
		color: Colors.grayscaleBlack,
	},
	// =======================
	privacyPolicySection: {
		width: '100%',
		flexDirection: 'row',
		justifyContent: 'space-between',
		marginTop: 20,
	},
	privacyPolicyLeft: {},
	privacyPolicyLeftText: {
		fontFamily: Fonts.regular,
		fontSize: Fonts.f14,
		// fontWeight: '400',
		fontStyle: 'normal',
		lineHeight: 18,
		textAlign: 'center',
		color: Colors.grayscale,
	},
	privacyPolicyRight: {
		flexDirection: 'row',
	},
	privacyPolicyRightVercion: {
		fontFamily: Fonts.regular,
		fontSize: Fonts.f14,
		// fontWeight: '400',
		fontStyle: 'normal',
		lineHeight: 18,
		textAlign: 'center',
		color: Colors.grayscale,
	},
})
