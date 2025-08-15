import { Colors, Fonts } from '@/constants/constants'
import { StyleSheet, Text, ScrollView, View } from 'react-native'

export default function PrivacyPolicyScreen() {
	return (
		<ScrollView style={styles.container}>
			<Text style={styles.title}>Политика конфиденциальности</Text>

			<View style={styles.content}>
				<Text style={styles.contentText}>
					В приложение есть ссылка на актуальный сайт, ориентируйтесь на
					статусы, чтобы определить доступность на текущий момент. В приложение
					есть ссылка на актуальный сайт, ориентируйтесь на статусы, чтобы
					определить доступность на текущий момент
				</Text>

				<Text style={styles.contentText}>
					В приложение есть ссылка на актуальный сайт, ориентируйтесь на
					статусы, чтобы определить доступность на текущий момент. В приложение
					есть ссылка на актуальный сайт, ориентируйтесь на статусы, чтобы
					определить доступность на текущий момент
				</Text>

				<Text style={styles.contentText}>
					В приложение есть ссылка на актуальный сайт, ориентируйтесь на
					статусы, чтобы определить доступность на текущий момент. В приложение
					есть ссылка на актуальный сайт, ориентируйтесь на статусы, чтобы
					определить доступность на текущий момент
				</Text>
			</View>
		</ScrollView>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingVertical: 24,
		paddingHorizontal: 20,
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
	content: {
		paddingBottom: 40,
	},
	contentText: {
		fontFamily: Fonts.regular,
		fontSize: Fonts.f14,
		// fontWeight: '400',
		fontStyle: 'normal',
		lineHeight: 18,
		color: Colors.grayscale,
		marginBottom: 12,
	},
})
