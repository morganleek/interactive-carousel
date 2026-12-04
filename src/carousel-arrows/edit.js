import { __ } from '@wordpress/i18n';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody, SelectControl } from '@wordpress/components';

const PATHS = {
	previous: 'M15 5l-7 7 7 7',
	next: 'M9 5l7 7-7 7',
};

export default function Edit( {
	attributes: { show },
	setAttributes,
	__unstableLayoutClassNames: layoutClassNames,
} ) {
	const directions = show === 'both' ? [ 'previous', 'next' ] : [ show ];

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Settings', 'interactive-carousel' ) }>
					<SelectControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Show', 'interactive-carousel' ) }
						value={ show }
						options={ [
							{
								value: 'both',
								label: __(
									'Both arrows',
									'interactive-carousel'
								),
							},
							{
								value: 'previous',
								label: __(
									'Previous only',
									'interactive-carousel'
								),
							},
							{
								value: 'next',
								label: __(
									'Next only',
									'interactive-carousel'
								),
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { show: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps( { className: layoutClassNames } ) }>
				{ directions.map( ( direction ) => (
					<span
						key={ direction }
						className={ `scm-carousel-arrow is-${ direction }` }
					>
						<svg viewBox="0 0 24 24" aria-hidden="true">
							<path d={ PATHS[ direction ] } />
						</svg>
					</span>
				) ) }
			</div>
		</>
	);
}
