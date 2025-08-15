import * as React from 'react'
import Svg, { SvgProps, Path } from 'react-native-svg'

interface ArrowRightSvgProps extends SvgProps {
	color?: string
}

const ArrowRightSvg = ({ color = '#fff', ...props }: ArrowRightSvgProps) => (
	<Svg width={24} height={24} fill='none' {...props}>
		<Path
			fill={color}
			fillRule='evenodd'
			d='M11.293 4.293a1 1 0 0 0 0 1.414L16.586 11H5a1 1 0 1 0 0 2h11.586l-5.293 5.293a1 1 0 0 0 1.414 1.414l7-7a1 1 0 0 0 0-1.414l-7-7a1 1 0 0 0-1.414 0Z'
			clipRule='evenodd'
		/>
	</Svg>
)
export default ArrowRightSvg
