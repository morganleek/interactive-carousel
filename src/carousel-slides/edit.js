import { useBlockProps, useInnerBlocksProps } from '@wordpress/block-editor';

import AddSlideToolbar from '../add-slide-toolbar';
import useCarousel from '../use-carousel';

const PRESET = 'var:preset|spacing|';

const getGap = ( value ) => {
	if ( typeof value !== 'string' || ! value ) {
		return undefined;
	}
	if ( value.startsWith( PRESET ) ) {
		return `var(--wp--preset--spacing--${ value.slice( PRESET.length ) })`;
	}
	// A unitless zero is invalid inside calc().
	return value === '0' ? '0px' : value;
};

export default function Edit( { attributes, clientId } ) {
	const { addSlide } = useCarousel( clientId );
	const gap = getGap( attributes.style?.spacing?.blockGap );
	const innerBlocksProps = useInnerBlocksProps(
		useBlockProps( {
			style: gap ? { '--scm-carousel-gap': gap } : {},
		} ),
		{
			orientation: 'horizontal',
			template: [ [ 'scm/carousel-slide' ] ],
			renderAppender: false,
		}
	);

	return (
		<>
			<AddSlideToolbar onClick={ addSlide } />
			<div { ...innerBlocksProps } />
		</>
	);
}
