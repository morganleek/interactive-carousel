import { createBlock } from '@wordpress/blocks';
import { store as blockEditorStore } from '@wordpress/block-editor';
import { store as coreStore } from '@wordpress/core-data';
import { useDispatch, useSelect } from '@wordpress/data';

/**
 * Finds the carousel a block belongs to (which may be the block itself).
 *
 * @param {string} clientId Block client ID.
 * @return {Object} Carousel details and an `addSlide` function.
 */
export default function useCarousel( clientId ) {
	const { slidesId, total, attributes } = useSelect(
		( select ) => {
			const {
				getBlockName,
				getBlockParentsByBlockName,
				getBlockAttributes,
				getBlockOrder,
			} = select( blockEditorStore );

			const rootId =
				getBlockName( clientId ) === 'scm/carousel'
					? clientId
					: getBlockParentsByBlockName(
							clientId,
							'scm/carousel',
							true
						)[ 0 ];

			// Breadth-first, so a carousel nested in a slide isn't matched.
			const queue = rootId ? [ ...getBlockOrder( rootId ) ] : [];
			let foundId;
			let queryId;
			while ( queue.length && ! foundId && ! queryId ) {
				const id = queue.shift();
				const name = getBlockName( id );
				if ( name === 'scm/carousel-slides' ) {
					foundId = id;
				} else if ( name === 'core/query' ) {
					queryId = id;
				} else if ( name !== 'scm/carousel' ) {
					queue.push( ...getBlockOrder( id ) );
				}
			}

			// A Query Loop's posts aren't blocks, so estimate them from its
			// posts per page, falling back to the Reading setting.
			let queryTotal = 0;
			if ( queryId ) {
				queryTotal =
					getBlockAttributes( queryId ).query?.perPage ||
					select( coreStore ).getEntityRecord( 'root', 'site' )
						?.posts_per_page ||
					10;
			}

			return {
				slidesId: foundId,
				total: foundId ? getBlockOrder( foundId ).length : queryTotal,
				attributes: rootId ? getBlockAttributes( rootId ) : null,
			};
		},
		[ clientId ]
	);
	const { insertBlock } = useDispatch( blockEditorStore );

	const perView = attributes?.slidesDesktop ?? 1;
	const max = Math.max( 0, total - perView );
	const step = attributes?.step === 'slide' ? 1 : perView;

	return {
		slidesId,
		total,
		perView,
		pageCount: Math.ceil( max / step ) + 1,
		addSlide: ( index = total ) =>
			insertBlock( createBlock( 'scm/carousel-slide' ), index, slidesId ),
	};
}
