import { registerBlockType } from '@wordpress/blocks';
import { __ } from '@wordpress/i18n';

import './style.scss';
import metadata from './block.json';
import Edit from './edit';

const variation = ( show, title ) => ( {
	name: show,
	title,
	attributes: { show },
	isActive: [ 'show' ],
	scope: [ 'inserter', 'transform' ],
} );

registerBlockType( metadata.name, {
	edit: Edit,
	variations: [
		{
			...variation(
				'both',
				__( 'Carousel Arrows', 'interactive-carousel' )
			),
			isDefault: true,
		},
		variation(
			'previous',
			__( 'Carousel Previous Arrow', 'interactive-carousel' )
		),
		variation(
			'next',
			__( 'Carousel Next Arrow', 'interactive-carousel' )
		),
	],
} );
