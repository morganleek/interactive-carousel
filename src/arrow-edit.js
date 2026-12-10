import { useBlockProps } from '@wordpress/block-editor';

const PATHS = {
	previous: 'M15 5l-7 7 7 7',
	next: 'M9 5l7 7-7 7',
};

// Builds the editor view for the arrow pointing in direction.
export default function arrowEdit( direction ) {
	return function Edit() {
		return (
			<span
				{ ...useBlockProps( {
					className: `scm-carousel-arrow is-${ direction }`,
				} ) }
			>
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<path d={ PATHS[ direction ] } />
				</svg>
			</span>
		);
	};
}
