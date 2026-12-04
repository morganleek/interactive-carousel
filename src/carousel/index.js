import { registerBlockType } from '@wordpress/blocks';
import { InnerBlocks } from '@wordpress/block-editor';
import { createHigherOrderComponent } from '@wordpress/compose';
import { addFilter } from '@wordpress/hooks';
import { __ } from '@wordpress/i18n';

import './style.scss';
import './editor.scss';
import metadata from './block.json';
import Edit, { CONTROLS } from './edit';

registerBlockType( metadata.name, {
	edit: Edit,
	save: () => <InnerBlocks.Content />,
	variations: [
		{
			name: 'posts',
			title: __( 'Post Carousel', 'interactive-carousel' ),
			description: __(
				'A carousel of posts from a Query Loop.',
				'interactive-carousel'
			),
			icon: 'images-alt',
			keywords: [ 'query', 'loop', 'posts' ],
			scope: [ 'inserter' ],
			innerBlocks: [
				[
					'core/query',
					{
						query: {
							perPage: 6,
							pages: 0,
							offset: 0,
							postType: 'post',
							order: 'desc',
							orderBy: 'date',
							author: '',
							search: '',
							exclude: [],
							sticky: '',
							inherit: false,
						},
					},
					[
						[
							'core/post-template',
							{},
							[
								[
									'core/post-featured-image',
									{ isLink: true, aspectRatio: '4/3' },
								],
								[ 'core/post-title', { isLink: true } ],
							],
						],
					],
				],
				CONTROLS,
			],
		},
	],
} );

// The server adds a Post Template's gap for the carousel, and the editor
// needs it too. Outside a carousel the variable does nothing.
const PRESET = 'var:preset|spacing|';

const getGap = ( value ) => {
	const gap =
		value && typeof value === 'object'
			? ( value.left ?? value.top )
			: value;
	if ( typeof gap !== 'string' || ! gap ) {
		return undefined;
	}
	if ( gap.startsWith( PRESET ) ) {
		return `var(--wp--preset--spacing--${ gap.slice( PRESET.length ) })`;
	}
	// A unitless zero is invalid inside calc().
	return gap === '0' ? '0px' : gap;
};

addFilter(
	'editor.BlockListBlock',
	'interactive-carousel/post-template-gap',
	createHigherOrderComponent(
		( BlockListBlock ) => ( props ) => {
			const gap =
				props.name === 'core/post-template' &&
				getGap( props.attributes.style?.spacing?.blockGap );
			if ( ! gap ) {
				return <BlockListBlock { ...props } />;
			}
			return (
				<BlockListBlock
					{ ...props }
					wrapperProps={ {
						...props.wrapperProps,
						style: {
							...props.wrapperProps?.style,
							'--scm-carousel-gap': gap,
						},
					} }
				/>
			);
		},
		'withCarouselGap'
	)
);
