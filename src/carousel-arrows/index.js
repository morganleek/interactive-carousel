import { createBlock, registerBlockType } from '@wordpress/blocks';
import { InnerBlocks } from '@wordpress/block-editor';

import './style.scss';
import metadata from './block.json';
import Edit from './edit';

// Before 1.3.0 this block drew the buttons itself, choosing them with "show".
const v1 = {
	attributes: {
		show: {
			type: 'string',
			enum: [ 'both', 'previous', 'next' ],
			default: 'both',
		},
	},
	save: () => null,
	isEligible: ( attributes, innerBlocks ) => ! innerBlocks.length,
	migrate: ( { show, ...attributes } ) => [
		attributes,
		( show === 'both' ? [ 'previous', 'next' ] : [ show ] ).map(
			( direction ) => createBlock( `scm/carousel-${ direction }` )
		),
	],
};

registerBlockType( metadata.name, {
	edit: Edit,
	save: () => <InnerBlocks.Content />,
	deprecated: [ v1 ],
} );
