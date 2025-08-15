import { StyleSheet, Text, ScrollView, View, Dimensions, Pressable } from 'react-native'
import { Link, SplashScreen, useFocusEffect } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

import { Header } from '@/components/Header'
import { HomeContent } from '@/components/HomeContent';
import { Colors, Fonts, Radius } from '@/constants/constants';
import { useRightLinkStore } from '@/store/RightLink';
import { useCallback, useEffect, useState } from 'react';
import { useNotificationsStore } from '@/store/Notifications';
import { useFonts } from 'expo-font';
import Toast from 'react-native-toast-message'

export default function HomeScreen() {
	const { fetchLink } = useRightLinkStore()
	const { startAddingNotifications } = useNotificationsStore()

	useFocusEffect(
		useCallback(() => {
			fetchLink()
		}, [fetchLink])
	)
	useEffect(() => {
		startAddingNotifications()
	}, [])
	useEffect(() => {
		const interval = setInterval(() => {
			fetchLink()
		}, 300000)

		return () => clearInterval(interval)
	}, [fetchLink])

	const toastConfig = {
		copyToast: () => (
			<View
				style={styles.toastWrap}
			>
				<Text style={styles.toastText}>Copied!</Text>
			</View>
		),
	}

	return (
		<SafeAreaView style={styles.content}>
			<View style={styles.toastPosition}>
				<Toast config={toastConfig} />
			</View>
			<Header />
			<View>
				<ScrollView>
					<HomeContent />
				</ScrollView>
			</View>
		</SafeAreaView>
	)
}

const styles = StyleSheet.create({
	content: {
		width: '100%',
		flex: 1,
		// padding: 20,
		backgroundColor: Colors.background,
		position: 'relative',

		justifyContent: 'flex-end',
	},
	toastPosition: {
		zIndex: 99,
		position: 'absolute',
		top: 0,
		right: 0,
		left: 0,
		width: '100%',
	},
	toastWrap: {
		height: 'auto',
		width: 'auto',
		margin: 'auto',
		paddingVertical: 8,
		paddingHorizontal: 16,
		backgroundColor: '#F7F9FC',
		borderRadius: Radius.r12,
		zIndex: 9,
		display: 'flex',
		justifyContent: 'center',
		alignItems: 'center',
	},
	toastText: {
		fontFamily: Fonts.medium,
		fontSize: Fonts.f14,
		lineHeight: 18,
		color: Colors.textDisabled,
	},
})
