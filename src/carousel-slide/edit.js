import {
	InnerBlocks,
	store as blockEditorStore,
	useBlockProps,
	useInnerBlocksProps,
} from '@wordpress/block-editor';
import { useSelect } from '@wordpress/data';

import AddSlideToolbar from '../add-slide-toolbar';
import useCarousel from '../use-carousel';

export default function Edit( { clientId } ) {
	const { addSlide } = useCarousel( clientId );
	const { index, isEmpty } = useSelect(
		( select ) => {
			const { getBlockIndex, getBlockCount } = select( blockEditorStore );
			return {
				index: getBlockIndex( clientId ),
				isEmpty: getBlockCount( clientId ) === 0,
			};
		},
		[ clientId ]
	);
	const innerBlocksProps = useInnerBlocksProps( useBlockProps(), {
		renderAppender: isEmpty ? InnerBlocks.ButtonBlockAppender : undefined,
	} );

	return (
		<>
			<AddSlideToolbar onClick={ () => addSlide( index + 1 ) } />
			<div { ...innerBlocksProps } />
		</>
	);
}
