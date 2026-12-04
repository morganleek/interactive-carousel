import { __ } from '@wordpress/i18n';
import { BlockControls } from '@wordpress/block-editor';
import { ToolbarButton, ToolbarGroup } from '@wordpress/components';

export default function AddSlideToolbar( { onClick } ) {
	return (
		<BlockControls>
			<ToolbarGroup>
				<ToolbarButton onClick={ () => onClick() }>
					{ __( 'Add slide', 'interactive-carousel' ) }
				</ToolbarButton>
			</ToolbarGroup>
		</BlockControls>
	);
}
