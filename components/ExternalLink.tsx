import ArrowRightSvg from '@/assets/icons/ArrowRightSvg';
import { Colors, Radius } from '@/constants/constants';
import { Link } from 'expo-router';
import { openBrowserAsync } from 'expo-web-browser';
import { type ComponentProps } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

type CustomProps = {
	href: string
  children?: React.ReactNode;
}

type Props = Omit<ComponentProps<typeof Link>, 'href'> & CustomProps

export function ExternalLink({ href, children, ...rest }: Props) {
  return (
		<Link
			style={styles.externalLink}
			target='_blank'
			{...rest}
			href={href}
			onPress={async event => {
				if (Platform.OS !== 'web') {
					event.preventDefault()
					await openBrowserAsync(href)
				}
			}}
		>
			{children}
		</Link>
	)
}

const styles = StyleSheet.create({
	externalLink: {
	},
})
