import { useBlockProps, useInnerBlocksProps } from '@wordpress/block-editor';

const TEMPLATE = [ [ 'scm/carousel-previous' ], [ 'scm/carousel-next' ] ];

export default function Edit( {
	__unstableLayoutClassNames: layoutClassNames,
} ) {
	const innerBlocksProps = useInnerBlocksProps(
		useBlockProps( { className: layoutClassNames } ),
		{ template: TEMPLATE, orientation: 'horizontal' }
	);

	return <div { ...innerBlocksProps } />;
}
