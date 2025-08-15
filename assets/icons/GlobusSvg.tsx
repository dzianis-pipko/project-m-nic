import * as React from 'react'
import Svg, { SvgProps, Path } from 'react-native-svg'
const GlobusSvg = (props: SvgProps) => (
	<Svg width={24} height={24} fill='none' {...props}>
		<Path
			stroke='#E0E6EF'
			strokeWidth={2}
			d='M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2m0 20C6.477 22 2 17.523 2 12S6.477 2 12 2m0 20c2.761 0 5-4.477 5-10S14.761 2 12 2m0 20c-2.761 0-5-4.477-5-10S9.239 2 12 2m0 20V2'
		/>
	</Svg>
)
export default GlobusSvg;
