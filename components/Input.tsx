import GlobusSvg from '@/assets/icons/GlobusSvg'
import LineSvg from '@/assets/icons/LineSvg'
import { Colors, Fonts, Radius } from '@/constants/constants'
import {
	StyleSheet,
	Text,
	TextInput,
	TextInputProps,
	TouchableOpacity,
	TouchableWithoutFeedback,
	View,
	Keyboard,
} from 'react-native'
import { ExternalLink } from './ExternalLink'
import ArrowRightSvg from '@/assets/icons/ArrowRightSvg'
import { Link } from 'expo-router'
import { useRightLinkStore } from '@/store/RightLink'
import * as Linking from 'expo-linking'
import CopySVG from '@/assets/icons/CopySVG'
import cn from 'classnames'
import Animated, {
	useSharedValue,
	useAnimatedStyle,
	withTiming,
	Easing,
} from 'react-native-reanimated'
import * as Clipboard from 'expo-clipboard'

import { useEffect } from 'react'
import { Loader } from './Loader'
import Toast from 'react-native-toast-message'

const LINE_HEIGHT = 18;

export const Input = (props: TextInputProps) => {
	const { link } = useRightLinkStore()

	const handleFocus = () => {
		Keyboard.dismiss()
	}

	const handleCopyLink = async () => {
		await Clipboard.setStringAsync(link)
		await Toast.show({
			type: 'copyToast',
			text1: 'copied!'
		})
	}

	const domainMatch = link.match(/\/\/([^\/]+)\//)
	const domain = domainMatch ? domainMatch[1] : ''

	return (
		<View style={styles.inputWrap}>
			<View style={styles.inputSection}>
				{!link && <Loader />}
				{link && (
					<View style={styles.inputContent}>
						<TextInput
							style={styles.input}
							placeholderTextColor={Colors.grayscalePlaceholder}
							// editable={false}
							editable={!!link}
							selectTextOnFocus={!!link}
							value={domain}
							{...props}
						/>
						<TouchableOpacity onPress={handleCopyLink}>
							<CopySVG />
						</TouchableOpacity>
					</View>
				)}
			</View>
			<TouchableOpacity
				style={[
					styles.inputSectionLink,
					!link && styles.inputSectionLinkDisabled,
				]}
				onPress={() => Linking.openURL(link)}
				disabled={!link}
			>
				<Text
					style={[
						styles.inputSectionLinkContentText,
						!link && styles.inputSectionLinkContentTextDisabled,
					]}
				>
					Перейти
				</Text>
				{/* <View style={styles.inputSectionLinkContent}>
						<ArrowRightSvg color={!link ? '#B3BCC5' : '#fff'} />
					</View> */}
			</TouchableOpacity>
		</View>
	)
}

const styles = StyleSheet.create({
	inputWrap: {
		width: '100%',
		height: 48,
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		gap: 8,
		// borderRadius: Radius.r12,
		overflow: 'hidden',
		marginBottom: 12,
	},
	inputSection: {
		position: 'relative',
		height: '100%',
		flex: 1,
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
		gap: 16,
		paddingHorizontal: 16,
		borderWidth: 2,
		borderStyle: 'solid',
		borderColor: Colors.grayscaleBorder,
		borderRadius: Radius.r12,
	},
	inputContent: {
		width: '100%',
		flex: 1,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	lineSvg: {
		position: 'absolute',
		top: '50%',
		left: 46,
		transform: [{ translateY: -LINE_HEIGHT / 2 }],
	},
	input: {
		height: '100%',
		flex: 1,
		fontFamily: Fonts.regular,
		fontSize: Fonts.f16,
		fontWeight: '400',
		fontStyle: 'normal',
		lineHeight: 20,
		textAlign: 'left',
		color: Colors.grayscaleBlack,
		textDecorationLine: 'none',
	},
	inputSectionLink: {
		height: 48,
		backgroundColor: Colors.violet,
		width: 87,
		borderRadius: Radius.r12,
		justifyContent: 'center',
		alignItems: 'center',
	},
	inputSectionLinkDisabled: {
		backgroundColor: Colors.grayscaleBorderBottom,
	},
	inputSectionLinkContent: {},
	inputSectionLinkContentText: {
		fontFamily: Fonts.medium,
		fontSize: Fonts.f14,
		lineHeight: 18,
		color: Colors.background,
	},
	inputSectionLinkContentTextDisabled: {
		color: Colors.textDisabled,
	},
})