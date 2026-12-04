export const ROOT = '.wp-block-scm-carousel';
// Carousel Slides, or the Post Template of a Query Loop.
export const TRACK = '.wp-block-scm-carousel-slides, .wp-block-post-template';

/**
 * Finds a carousel's track, skipping tracks of carousels nested inside it.
 *
 * @param {HTMLElement} root Carousel element.
 * @return {HTMLElement|undefined} Track element.
 */
export default function findTrack( root ) {
	return [ ...root.querySelectorAll( TRACK ) ].find(
		( track ) => track.closest( ROOT ) === root
	);
}
