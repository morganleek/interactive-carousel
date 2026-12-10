<?php
/**
 * @var array    $attributes Block attributes.
 * @var string   $content    Inner blocks' markup.
 * @var WP_Block $block      Block instance.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Before 1.3.0 the buttons weren't inner blocks, and "show" chose them. Draw
// those until the post is saved again.
if ( empty( $block->parsed_block['innerBlocks'] ) ) {
	$show    = $block->parsed_block['attrs']['show'] ?? 'both';
	$content = '';
	foreach ( 'both' === $show ? array( 'previous', 'next' ) : array( $show ) as $direction ) {
		if ( in_array( $direction, array( 'previous', 'next' ), true ) ) {
			$content .= render_block(
				array(
					'blockName'    => 'scm/carousel-' . $direction,
					'attrs'        => array(),
					'innerBlocks'  => array(),
					'innerHTML'    => '',
					'innerContent' => array(),
				)
			);
		}
	}
}
?>
<div
	<?php echo get_block_wrapper_attributes(); ?>
	data-wp-interactive="scm/carousel"
	data-wp-bind--hidden="state.isStatic"
>
	<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
</div>
