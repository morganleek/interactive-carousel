import { __ } from '@wordpress/i18n';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody, RadioControl, SelectControl } from '@wordpress/components';

import useCarousel from '../use-carousel';

export default function Edit( {
	attributes: { target, appearance },
	setAttributes,
	clientId,
	__unstableLayoutClassNames: layoutClassNames = '',
} ) {
	const { total, perView } = useCarousel( clientId );
	const pages = Math.max( 1, Math.ceil( total / perView ) );
	const count = target === 'page' ? pages : total;
	const currentCount = target === 'page' ? 1 : perView;

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Settings', 'interactive-carousel' ) }>
					<RadioControl
						label={
							appearance === 'numbers'
								? __(
										'Show a number for each',
										'interactive-carousel'
									)
								: __(
										'Show a dot for each',
										'interactive-carousel'
									)
						}
						selected={ target }
						options={ [
							{
								value: 'slide',
								label: __( 'Slide', 'interactive-carousel' ),
								description: __(
									'Every slide in view is highlighted.',
									'interactive-carousel'
								),
							},
							{
								value: 'page',
								label: __( 'Page', 'interactive-carousel' ),
								description: __(
									'A page is one full view of slides, so the number of pages changes with the screen size.',
									'interactive-carousel'
								),
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { target: value } )
						}
					/>
					<SelectControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Appearance', 'interactive-carousel' ) }
						value={ appearance }
						options={ [
							{
								value: 'dots',
								label: __( 'Dots', 'interactive-carousel' ),
							},
							{
								value: 'numbers',
								label: __( 'Numbers', 'interactive-carousel' ),
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { appearance: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<div
				{ ...useBlockProps( {
					className: `${ layoutClassNames } has-${ appearance }`,
				} ) }
			>
				{ Array.from( { length: count }, ( _, i ) => (
					<span
						key={ i }
						className={ `scm-carousel-nav-button${
							i < currentCount ? ' is-current' : ''
						}` }
					>
						{ appearance === 'numbers' && i + 1 }
					</span>
				) ) }
			</div>
		</>
	);
}
