import { Colors, Fonts } from '@/constants/constants';
import { useRightLinkStore } from '@/store/RightLink';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useCallback, useEffect, useState } from 'react';
import 'react-native-reanimated';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	const [appIsReady, setAppIsReady] = useState(false)
	const { fetchLink } = useRightLinkStore()
	const [fontsLoaded, fontsError] = useFonts({
    'gteestiprodisplay_regular': require('../assets/fonts/gteestiprodisplay_regular.otf'),
    'gteestiprodisplay_medium': require('../assets/fonts/gteestiprodisplay_medium.otf'),
    'gteestiprodisplay_bold': require('../assets/fonts/gteestiprodisplay_bold.otf'),
	})

	const [linkFetched, setLinkFetched] = useState(false)

	useEffect(() => {
		const loadResources = async () => {
			try {
				await fetchLink()
			} finally {
				setLinkFetched(true)
			}
		}
		loadResources()
	}, [fetchLink])

	useEffect(() => {
		if (fontsLoaded && linkFetched) {
			SplashScreen.hideAsync()
			setAppIsReady(true)
		}
	}, [fontsLoaded, linkFetched])

	if (!appIsReady) {
		return null
	}

	return (
		<Stack
			screenOptions={{
				statusBarColor: '#F2F5F9',
				statusBarStyle: 'dark',
			}}
		>
			<Stack.Screen name='index' options={{ headerShown: false }} />
			<Stack.Screen
				name='notifications'
				options={{
					title: 'Уведомления',
					headerStyle: {
						backgroundColor: Colors.background,
					},
					headerTintColor: Colors.grayscaleBlack,
					headerTitleAlign: 'center',
					headerTitleStyle: {
						fontFamily: Fonts.medium,
						fontSize: Fonts.f16,
						// fontWeight: '500',
					},
				}}
			/>
			<Stack.Screen
				name='privacy-policy'
				options={{
					title: 'Политика конфиденциальности',
					headerStyle: {
						backgroundColor: Colors.background,
					},
					headerTintColor: Colors.grayscaleBlack,
					headerTitleAlign: 'center',
					headerTitleStyle: {
						fontFamily: Fonts.medium,
						fontSize: Fonts.f16,
						// fontWeight: '500',
					},
				}}
			/>
			<Stack.Screen name='+not-found' />
		</Stack>
	)
}
