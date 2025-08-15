import * as React from 'react'
import Svg, { SvgProps, Path } from 'react-native-svg'

const LogoSvg = () => (
	<Svg
		width={32}
		height={32}
		fill='none'
	>
		<Path
			fill='#5C51DE'
			fillRule='evenodd'
			d='M10.307 3.214C3.246 6.358.07 14.63 3.214 21.693c.425.955.944 1.84 1.542 2.646l6.681-14.329a2 2 0 0 1 3.577-.097l3.614 6.76 5.597-12c-3.912-2.835-9.187-3.566-13.918-1.46ZM27.244 7.66l-6.681 14.328a2 2 0 0 1-3.576.098l-3.615-6.761-5.597 12.002c3.912 2.835 9.187 3.565 13.918 1.458 7.062-3.144 10.237-11.417 7.093-18.479a14.044 14.044 0 0 0-1.542-2.646Z'
			clipRule='evenodd'
		/>
	</Svg>
)
export default LogoSvg
