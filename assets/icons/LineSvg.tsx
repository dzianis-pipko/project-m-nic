import * as React from 'react'
import Svg, { SvgProps, Path } from 'react-native-svg'
const LineSvg = (props: SvgProps) => (
	<Svg
		width={2}
		height={20}
		fill='none'
		{...props}
	>
		<Path stroke='#E0E6EF' strokeLinecap='round' strokeWidth={2} d='M1 1v18' />
	</Svg>
)
export default LineSvg
