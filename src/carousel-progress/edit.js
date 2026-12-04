import { __ } from '@wordpress/i18n';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody, TextControl } from '@wordpress/components';

import useCarousel from '../use-carousel';

export default function Edit( {
	attributes: { separator },
	setAttributes,
	clientId,
} ) {
	const { pageCount } = useCarousel( clientId );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Settings', 'interactive-carousel' ) }>
					<TextControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Separator', 'interactive-carousel' ) }
						value={ separator }
						onChange={ ( value ) =>
							setAttributes( { separator: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps() }>
				1{ separator }
				{ pageCount }
			</div>
		</>
	);
}
