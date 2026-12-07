import { store, getContext, getElement } from '@wordpress/interactivity';

import findTrack, { ROOT } from '../find-track';
import updateBleed from '../update-bleed';

// While a track scrolls itself to a chosen slide, its intermediate positions
// must not overwrite the index, or quick repeat clicks would be lost.
const locks = new WeakMap();

const getSlides = ( track ) => [ ...track.children ];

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

const isRtl = ( track ) => window.getComputedStyle( track ).direction === 'rtl';

// Moves the track to context.index.
const scrollTrack = ( track, context, instant ) => {
	// Long enough for the first scroll event, which then shortens it.
	lock( track, context, 1000 );
	track.scrollTo( {
		left: context.index * getStride( track ) * ( isRtl( track ) ? -1 : 1 ),
		behavior: instant ? 'instant' : 'smooth',
	} );
};

// Duration of each half of a fade, in milliseconds.
const FADE = 250;
const fades = new WeakMap();

// Fades the track out, jumps to context.index, then fades it back in.
const fadeTrack = ( track, context ) => {
	const running = fades.get( track );
	// A fade on its way out jumps to the newest index when it gets there.
	if ( running?.phase === 'out' ) {
		return;
	}
	// A fade on its way back in turns around from where it is.
	const from = parseFloat( window.getComputedStyle( track ).opacity );
	running?.animation.cancel();

	const fadeOut = track.animate( [ { opacity: from }, { opacity: 0 } ], {
		duration: FADE * from,
		easing: 'ease-in',
		fill: 'forwards',
	} );
	const fade = { phase: 'out', animation: fadeOut };
	fades.set( track, fade );

	fadeOut.finished
		.then( () => {
			scrollTrack( track, context, true );
			fade.phase = 'in';
			fade.animation = track.animate(
				[ { opacity: 0 }, { opacity: 1 } ],
				{ duration: FADE, easing: 'ease-out' }
			);
			fadeOut.cancel();
			return fade.animation.finished;
		} )
		.then(
			() => {
				if ( fades.get( track ) === fade ) {
					fades.delete( track );
				}
			},
			// Cancelled by a newer fade, which has taken over.
			() => {}
		);
};

const scrollToIndex = ( track, context, index, instant = false ) => {
	context.index = Math.max( 0, Math.min( index, getMaxIndex( context ) ) );

	// A fade doesn't move anything on screen, so it suits reduced motion.
	if ( ! instant && context.transition === 'fade' ) {
		fadeTrack( track, context );
		return;
	}
	const reduceMotion = window.matchMedia(
		'(prefers-reduced-motion: reduce)'
	).matches;
	scrollTrack( track, context, instant || reduceMotion );
};

// Moves to the next (1) or previous (-1) stop, looping if allowed.
const move = ( track, context, direction ) => {
	const stops = getStops( context );
	let stop =
		direction > 0
			? stops.find( ( i ) => i > context.index )
			: stops.findLast( ( i ) => i < context.index );
	if ( stop === undefined && context.loop ) {
		stop = direction > 0 ? 0 : getMaxIndex( context );
	}
	if ( stop !== undefined ) {
		scrollToIndex( track, context, stop );
	}
};

const getTrack = () => {
	const root = getElement().ref.closest( ROOT );
	return root && findTrack( root );
};

const goTo = ( index ) => {
	const track = getTrack();
	if ( track ) {
		scrollToIndex( track, getContext(), index );
	}
};

// A fading track can't be scrolled by hand, so it handles swipes and arrow
// keys itself. Returns a cleanup function.
const SWIPE = 40;
const addFadeControls = ( track, context ) => {
	// Left and right are swapped in right-to-left languages.
	const sign = () => ( isRtl( track ) ? -1 : 1 );
	let startX;

	const onPointerDown = ( event ) => {
		startX = event.pointerType === 'mouse' ? undefined : event.clientX;
	};
	const onPointerUp = ( event ) => {
		if ( startX === undefined ) {
			return;
		}
		const distance = event.clientX - startX;
		startX = undefined;
		if ( Math.abs( distance ) >= SWIPE ) {
			move( track, context, distance < 0 ? sign() : -sign() );
		}
	};
	const onPointerCancel = () => {
		startX = undefined;
	};
	const onKeyDown = ( event ) => {
		// Only when the track itself has focus, not a link inside a slide.
		if ( event.target !== track ) {
			return;
		}
		const keys = { ArrowRight: sign(), ArrowLeft: -sign() };
		if ( keys[ event.key ] ) {
			event.preventDefault();
			move( track, context, keys[ event.key ] );
		}
	};

	track.addEventListener( 'pointerdown', onPointerDown );
	track.addEventListener( 'pointerup', onPointerUp );
	track.addEventListener( 'pointercancel', onPointerCancel );
	track.addEventListener( 'keydown', onKeyDown );
	return () => {
		track.removeEventListener( 'pointerdown', onPointerDown );
		track.removeEventListener( 'pointerup', onPointerUp );
		track.removeEventListener( 'pointercancel', onPointerCancel );
		track.removeEventListener( 'keydown', onKeyDown );
		fades.get( track )?.animation.cancel();
		fades.delete( track );
	};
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
			const track = getTrack();
			if ( track ) {
				move( track, getContext(), 1 );
			}
		},
		previous() {
			const track = getTrack();
			if ( track ) {
				move( track, getContext(), -1 );
			}
		},
		goToItem() {
			goTo( getContext().item.index );
		},
	},
	callbacks: {
		// Runs on the carousel, so it works for any kind of track.
		init() {
			const track = findTrack( getElement().ref );
			if ( ! track ) {
				return;
			}
			const context = getContext();

			if ( ! track.hasAttribute( 'tabindex' ) ) {
				track.tabIndex = 0;
			}
			if ( ! track.hasAttribute( 'aria-label' ) ) {
				track.setAttribute( 'aria-label', state.i18n.slides );
			}

			// The stylesheet owns the breakpoints; read back its answer.
			let lastSize;
			let firstSlide;
			const measure = () => {
				// Ignore height changes, which would interrupt a scroll.
				const size = [ firstSlide, document.documentElement ]
					.map( ( el ) => el?.getBoundingClientRect().width )
					.join();
				if ( size === lastSize ) {
					return;
				}
				lastSize = size;
				const perView = parseInt(
					window
						.getComputedStyle( track )
						.getPropertyValue( '--scm-carousel-per-view' ),
					10
				);
				context.perView = perView || 1;
				updateBleed( track );
				scrollToIndex( track, context, context.index, true );
			};

			// A slide resizes when the per-view count changes, even if the
			// track itself doesn't. The track can also move without
			// resizing, which changes its bleed.
			const resizes = new window.ResizeObserver( measure );
			resizes.observe( track );
			resizes.observe( document.documentElement );

			// Also runs when the slides change, such as when a Query Loop
			// loads another page of posts.
			const update = () => {
				const slides = getSlides( track );
				context.total = slides.length;
				slides.forEach( ( slide, i ) =>
					slide.setAttribute(
						'aria-label',
						format( state.i18n.slideLabel, i + 1, slides.length )
					)
				);
				if ( slides[ 0 ] !== firstSlide ) {
					if ( firstSlide ) {
						resizes.unobserve( firstSlide );
					}
					firstSlide = slides[ 0 ];
					if ( firstSlide ) {
						resizes.observe( firstSlide );
					}
				}
				lastSize = undefined;
				measure();
			};
			update();
			const mutations = new window.MutationObserver( update );
			mutations.observe( track, { childList: true } );

			const onScroll = () => {
				if ( locks.has( track ) ) {
					lock( track, context, 150 );
				} else {
					syncIndex( track, context );
				}
			};
			track.addEventListener( 'scroll', onScroll, { passive: true } );

			const removeFadeControls =
				context.transition === 'fade'
					? addFadeControls( track, context )
					: () => {};

			return () => {
				removeFadeControls();
				resizes.disconnect();
				mutations.disconnect();
				track.removeEventListener( 'scroll', onScroll );
				clearTimeout( locks.get( track ) );
				locks.delete( track );
			};
		},
	},
} );
