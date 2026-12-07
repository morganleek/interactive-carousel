import { __ } from '@wordpress/i18n';
import {
	InspectorControls,
	useBlockProps,
	useInnerBlocksProps,
} from '@wordpress/block-editor';
import {
	PanelBody,
	RadioControl,
	RangeControl,
	SelectControl,
	TextControl,
	ToggleControl,
} from '@wordpress/components';
import { useRefEffect } from '@wordpress/compose';

import AddSlideToolbar from '../add-slide-toolbar';
import findTrack from '../find-track';
import updateBleed from '../update-bleed';
import useCarousel from '../use-carousel';

const slide = ( number ) => [
	'scm/carousel-slide',
	{
		style: {
			color: { background: '#f0f0f0', text: '#1e1e1e' },
			spacing: {
				padding: {
					top: '3rem',
					right: '1.5rem',
					bottom: '3rem',
					left: '1.5rem',
				},
			},
		},
	},
	[
		[
			'core/paragraph',
			{
				placeholder: __( 'Slide content', 'interactive-carousel' ),
				content: `${ __( 'Slide', 'interactive-carousel' ) } ${ number }`,
			},
		],
	],
];

export const CONTROLS = [
	'core/group',
	{
		layout: {
			type: 'flex',
			flexWrap: 'wrap',
			justifyContent: 'space-between',
		},
	},
	[
		[ 'scm/carousel-arrows' ],
		[ 'scm/carousel-nav' ],
		[ 'scm/carousel-progress' ],
	],
];

const TEMPLATE = [
	[ 'scm/carousel-slides', {}, [ 1, 2, 3, 4, 5 ].map( slide ) ],
	CONTROLS,
];

const PER_VIEW = [
	[ 'slidesMobile', __( 'Mobile', 'interactive-carousel' ) ],
	[ 'slidesTablet', __( 'Tablet', 'interactive-carousel' ) ],
	[ 'slidesDesktop', __( 'Desktop', 'interactive-carousel' ) ],
];

export default function Edit( { attributes, setAttributes, clientId } ) {
	const { cropped, step, loop, transition, label } = attributes;
	const { slidesId, addSlide } = useCarousel( clientId );
	// Keeps the Non Cropped preview reaching the edges of the canvas. The
	// track can appear or change later, so watch the whole carousel.
	const ref = useRefEffect( ( root ) => {
		const { defaultView, documentElement } = root.ownerDocument;
		let frame;
		const update = () => {
			defaultView.cancelAnimationFrame( frame );
			frame = defaultView.requestAnimationFrame( () => {
				const track = findTrack( root );
				if ( track ) {
					updateBleed( track );
				}
			} );
		};
		const resizes = new defaultView.ResizeObserver( update );
		resizes.observe( root );
		resizes.observe( documentElement );
		const mutations = new defaultView.MutationObserver( update );
		mutations.observe( root, { childList: true, subtree: true } );
		update();
		return () => {
			resizes.disconnect();
			mutations.disconnect();
			defaultView.cancelAnimationFrame( frame );
		};
	}, [] );
	const blockProps = useBlockProps( {
		ref,
		className: cropped ? undefined : 'is-non-cropped',
		style: {
			'--scm-carousel-mobile': attributes.slidesMobile,
			'--scm-carousel-tablet': attributes.slidesTablet,
			'--scm-carousel-desktop': attributes.slidesDesktop,
		},
	} );
	const innerBlocksProps = useInnerBlocksProps( blockProps, {
		template: TEMPLATE,
	} );

	return (
		<>
			{ slidesId && <AddSlideToolbar onClick={ addSlide } /> }
			<InspectorControls>
				<PanelBody
					title={ __( 'Slides per view', 'interactive-carousel' ) }
				>
					{ PER_VIEW.map( ( [ name, title ] ) => (
						<RangeControl
							key={ name }
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label={ title }
							value={ attributes[ name ] }
							onChange={ ( value ) =>
								setAttributes( { [ name ]: value } )
							}
							min={ 1 }
							max={ 8 }
						/>
					) ) }
				</PanelBody>
				<PanelBody title={ __( 'Cropping', 'interactive-carousel' ) }>
					<RadioControl
						label={ __( 'Slider', 'interactive-carousel' ) }
						selected={ cropped ? 'cropped' : 'non-cropped' }
						options={ [
							{
								value: 'cropped',
								label: __( 'Cropped', 'interactive-carousel' ),
								description: __(
									'Hides slides outside the slider.',
									'interactive-carousel'
								),
							},
							{
								value: 'non-cropped',
								label: __(
									'Non Cropped',
									'interactive-carousel'
								),
								description: __(
									'Shows slides outside the slider, up to the edges of the screen.',
									'interactive-carousel'
								),
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { cropped: value === 'cropped' } )
						}
					/>
				</PanelBody>
				<PanelBody title={ __( 'Behaviour', 'interactive-carousel' ) }>
					<SelectControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Arrows move by', 'interactive-carousel' ) }
						help={ __(
							'Also sets what the progress block counts.',
							'interactive-carousel'
						) }
						value={ step }
						options={ [
							{
								value: 'page',
								label: __(
									'A full page',
									'interactive-carousel'
								),
							},
							{
								value: 'slide',
								label: __(
									'One slide',
									'interactive-carousel'
								),
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { step: value } )
						}
					/>
					<SelectControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Transition', 'interactive-carousel' ) }
						help={
							transition === 'fade'
								? __(
										'Slides fade out and back in. Visitors move with the controls, swipes or arrow keys rather than scrolling. Shown on the site, not in the editor.',
										'interactive-carousel'
									)
								: undefined
						}
						value={ transition }
						options={ [
							{
								value: 'slide',
								label: __( 'Slide', 'interactive-carousel' ),
							},
							{
								value: 'fade',
								label: __( 'Fade', 'interactive-carousel' ),
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { transition: value } )
						}
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							'Return to start at the end',
							'interactive-carousel'
						) }
						checked={ loop }
						onChange={ ( value ) =>
							setAttributes( { loop: value } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __(
							'Accessible label',
							'interactive-carousel'
						) }
						help={ __(
							'Describes the carousel to screen readers.',
							'interactive-carousel'
						) }
						value={ label }
						onChange={ ( value ) =>
							setAttributes( { label: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...innerBlocksProps } />
		</>
	);
}
