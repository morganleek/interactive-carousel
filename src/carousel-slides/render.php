<?php
/**
 * @var array    $attributes Block attributes.
 * @var string   $content    Inner blocks markup.
 * @var WP_Block $block      Block instance.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$extra = array();
$gap   = interactive_carousel_gap( $attributes['style']['spacing']['blockGap'] ?? '' );
if ( $gap ) {
	$extra['style'] = '--scm-carousel-gap:' . $gap . ';';
}
?>
<div
	<?php echo get_block_wrapper_attributes( $extra ); ?>
	data-total="<?php echo esc_attr( count( $block->inner_blocks ) ); ?>"
	role="group"
	aria-label="<?php esc_attr_e( 'Slides', 'interactive-carousel' ); ?>"
	tabindex="0"
>
	<?php echo $content; ?>
</div>
