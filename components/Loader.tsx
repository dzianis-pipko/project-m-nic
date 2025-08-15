import {
	StyleSheet,
	TextInputProps,
	View,
} from 'react-native'
import Animated, {
	useSharedValue,
	useAnimatedStyle,
	withTiming,
	Easing,
} from 'react-native-reanimated'

import { useEffect } from 'react'

const LINE_HEIGHT = 18

export const Loader = () => {

	const opacity1 = useSharedValue(1)
	const opacity2 = useSharedValue(0.2)
	const opacity3 = useSharedValue(0.2)

	const animateDot = (opacity: Animated.SharedValue<number>) => {
		opacity.value = withTiming(
			1,
			{
				duration: 500,
				easing: Easing.linear,
			},
			() => {
				opacity.value = withTiming(0.2, {
					duration: 500,
					easing: Easing.linear,
				})
			}
		)
	}

	const dot1Style = useAnimatedStyle(() => {
		return {
			opacity: opacity1.value,
		}
	})

	const dot2Style = useAnimatedStyle(() => {
		return {
			opacity: opacity2.value,
		}
	})

	const dot3Style = useAnimatedStyle(() => {
		return {
			opacity: opacity3.value,
		}
	})

	useEffect(() => {
		const interval = setInterval(() => {
			animateDot(opacity1)
			setTimeout(() => animateDot(opacity2), 500)
			setTimeout(() => animateDot(opacity3), 1000)
		}, 1500)

		return () => clearInterval(interval)
	}, [])

	return (
		<View style={styles.stage}>
			<Animated.View style={[styles.dot, dot1Style]} />
			<Animated.View style={[styles.dot, dot2Style]} />
			<Animated.View style={[styles.dot, dot3Style]} />
		</View>
	)
}

const styles = StyleSheet.create({
	stage: {
		width: 20,
		paddingTop: 8,
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	dot: {
		width: 4,
		height: 4,
		borderRadius: 5,
		backgroundColor: '#9880ff',
		opacity: 0.7,
	},
})
