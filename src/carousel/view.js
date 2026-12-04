import { store, getContext, getElement } from '@wordpress/interactivity';

import updateBleed from '../update-bleed';

const ROOT = '.wp-block-scm-carousel';
const TRACK = '.wp-block-scm-carousel-slides';
const SLIDE = '.wp-block-scm-carousel-slide';

// While a track scrolls itself to a chosen slide, its intermediate positions
// must not overwrite the index, or quick repeat clicks would be lost.
const locks = new WeakMap();

const getSlides = ( track ) =>
	[ ...track.children ].filter( ( el ) => el.matches( SLIDE ) );

const getMaxIndex = ( { total, perView } ) => Math.max( 0, total - perView );

// Mirrored by interactive_carousel_get_stops() in PHP.
const getStops = ( context, step = context.step ) => {
	const max = getMaxIndex( context );
	const increment = step === 'slide' ? 1 : context.perView;
	const stops = [];
	for ( let i = 0; i < max; i += increment ) {
		stops.push( i );
	}
	stops.push( max );
	return stops;
};

const getPage = ( context, step ) =>
	getStops( context, step ).findLastIndex(
		( stop ) => stop <= context.index
	);

const format = ( template, ...values ) =>
	template.replace( /%(?:(\d+)\$)?d/g, ( match, position ) =>
		String( values[ ( position || 1 ) - 1 ] )
	);

// Distance between the starting edges of two neighbouring slides.
const getStride = ( track ) => {
	const [ first, second ] = getSlides( track );
	return second ? Math.abs( second.offsetLeft - first.offsetLeft ) : 0;
};

const syncIndex = ( track, context ) => {
	const stride = getStride( track );
	if ( ! stride ) {
		return;
	}
	// scrollLeft is negative in right-to-left languages.
	const index = Math.round( Math.abs( track.scrollLeft ) / stride );
	context.index = Math.min( index, getMaxIndex( context ) );
};

const lock = ( track, context, delay ) => {
	clearTimeout( locks.get( track ) );
	locks.set(
		track,
		setTimeout( () => {
			locks.delete( track );
			syncIndex( track, context );
		}, delay )
	);
};

const scrollToIndex = ( track, context, index, instant = false ) => {
	const isRtl = window.getComputedStyle( track ).direction === 'rtl';
	const reduceMotion = window.matchMedia(
		'(prefers-reduced-motion: reduce)'
	).matches;

	context.index = Math.max( 0, Math.min( index, getMaxIndex( context ) ) );
	// Long enough for the first scroll event, which then shortens it.
	lock( track, context, 1000 );
	track.scrollTo( {
		left: context.index * getStride( track ) * ( isRtl ? -1 : 1 ),
		behavior: instant || reduceMotion ? 'instant' : 'smooth',
	} );
};

const getTrack = () => getElement().ref.closest( ROOT )?.querySelector( TRACK );

const goTo = ( index ) => {
	const track = getTrack();
	if ( track ) {
		scrollToIndex( track, getContext(), index );
	}
};

const { state } = store( 'scm/carousel', {
	state: {
		get currentPage() {
			return getPage( getContext() ) + 1;
		},
		get pageCount() {
			return getStops( getContext() ).length;
		},
		get progressLabel() {
			return format(
				state.i18n.progress,
				state.currentPage,
				state.pageCount
			);
		},
		get isStatic() {
			return getMaxIndex( getContext() ) === 0;
		},
		get isPrevDisabled() {
			const context = getContext();
			return ! context.loop && context.index <= 0;
		},
		get isNextDisabled() {
			const context = getContext();
			return ! context.loop && context.index >= getMaxIndex( context );
		},
		get navItems() {
			const context = getContext();
			const byPage = context.target === 'page';
			const indexes = byPage
				? getStops( context, 'page' )
				: Array.from( { length: context.total }, ( _, i ) => i );
			const label = byPage ? state.i18n.goToPage : state.i18n.goToSlide;

			return indexes.map( ( index, i ) => ( {
				index,
				number: i + 1,
				label: format( label, i + 1 ),
			} ) );
		},
		// Every slide in view counts as current, because the last few slides
		// can't scroll all the way to the start of the track.
		get isItemCurrent() {
			const context = getContext();
			const { index } = context.item;
			if ( context.target === 'page' ) {
				// Navigation pages are full views, however the arrows move.
				const stops = getStops( context, 'page' );
				return stops[ getPage( context, 'page' ) ] === index;
			}
			return (
				index >= context.index &&
				index < context.index + context.perView
			);
		},
	},
	actions: {
		next() {
			const context = getContext();
			const stop = getStops( context ).find( ( i ) => i > context.index );
			if ( stop !== undefined ) {
				goTo( stop );
			} else if ( context.loop ) {
				goTo( 0 );
			}
		},
		previous() {
			const context = getContext();
			const stop = getStops( context ).findLast(
				( i ) => i < context.index
			);
			if ( stop !== undefined ) {
				goTo( stop );
			} else if ( context.loop ) {
				goTo( getMaxIndex( context ) );
			}
		},
		goToItem() {
			goTo( getContext().item.index );
		},
		onScroll() {
			const { ref } = getElement();
			const context = getContext();
			if ( locks.has( ref ) ) {
				lock( ref, context, 150 );
			} else {
				syncIndex( ref, context );
			}
		},
	},
	callbacks: {
		init() {
			const { ref } = getElement();
			const context = getContext();
			const slides = getSlides( ref );

			context.total = slides.length;
			slides.forEach( ( slide, i ) =>
				slide.setAttribute(
					'aria-label',
					format( state.i18n.slideLabel, i + 1, slides.length )
				)
			);

			// The stylesheet owns the breakpoints; read back its answer.
			let lastSize;
			const measure = () => {
				// Ignore height changes, which would interrupt a scroll.
				const size = [ slides[ 0 ], document.documentElement ]
					.map( ( el ) => el?.getBoundingClientRect().width )
					.join();
				if ( size === lastSize ) {
					return;
				}
				lastSize = size;
				const perView = parseInt(
					window
						.getComputedStyle( ref )
						.getPropertyValue( '--scm-carousel-per-view' ),
					10
				);
				context.perView = perView || 1;
				updateBleed( ref );
				scrollToIndex( ref, context, context.index, true );
			};

			// A slide resizes when the per-view count changes, even if the
			// track itself doesn't. Runs once immediately on observe.
			const observer = new window.ResizeObserver( measure );
			observer.observe( ref );
			// The track can move without resizing, which changes its bleed.
			observer.observe( document.documentElement );
			if ( slides[ 0 ] ) {
				observer.observe( slides[ 0 ] );
			}

			return () => {
				observer.disconnect();
				clearTimeout( locks.get( ref ) );
				locks.delete( ref );
			};
		},
	},
} );
