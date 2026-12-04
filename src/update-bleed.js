/**
 * Stores the distance from a track's content to each edge of the viewport, so
 * the stylesheet can extend a non-cropped track to the edges of the screen.
 *
 * Measures the content box, which stays put when the bleed itself changes.
 *
 * @param {HTMLElement} track Slides element.
 */
export default function updateBleed( track ) {
	const { documentElement, defaultView } = track.ownerDocument;
	const { paddingLeft, paddingRight } = defaultView.getComputedStyle( track );
	const { left, right } = track.getBoundingClientRect();
	const set = ( side, distance ) =>
		track.style.setProperty(
			`--scm-carousel-bleed-${ side }`,
			`${ Math.max( 0, distance ) }px`
		);

	set( 'left', left + parseFloat( paddingLeft ) );
	set(
		'right',
		documentElement.clientWidth - right + parseFloat( paddingRight )
	);
}
