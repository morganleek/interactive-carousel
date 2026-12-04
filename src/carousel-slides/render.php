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
$gap   = $attributes['style']['spacing']['blockGap'] ?? '';

if ( is_string( $gap ) && '' !== $gap ) {
	if ( 0 === strpos( $gap, 'var:preset|spacing|' ) ) {
		$gap = 'var(--wp--preset--spacing--' . _wp_to_kebab_case( substr( $gap, 19 ) ) . ')';
	}
	// A unitless zero is invalid inside calc().
	$gap = '0' === $gap ? '0px' : $gap;
	if ( ! preg_match( '/[;{}\\\\]/', $gap ) ) {
		$extra['style'] = '--scm-carousel-gap:' . $gap . ';';
	}
}
?>
<div
	<?php echo get_block_wrapper_attributes( $extra ); ?>
	data-wp-interactive="scm/carousel"
	data-wp-init="callbacks.init"
	data-wp-on--scroll="actions.onScroll"
	data-total="<?php echo esc_attr( count( $block->inner_blocks ) ); ?>"
	role="group"
	aria-label="<?php esc_attr_e( 'Slides', 'interactive-carousel' ); ?>"
	tabindex="0"
>
	<?php echo $content; ?>
</div>
