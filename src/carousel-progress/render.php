<?php
/**
 * @var array $attributes Block attributes.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<div
	<?php echo get_block_wrapper_attributes(); ?>
	data-wp-interactive="scm/carousel"
	data-wp-bind--hidden="state.isStatic"
>
	<span aria-hidden="true"><span data-wp-text="state.currentPage"></span><?php echo esc_html( $attributes['separator'] ); ?><span data-wp-text="state.pageCount"></span></span>
	<span class="scm-carousel-sr-only" aria-live="polite" aria-atomic="true" data-wp-text="state.progressLabel"></span>
</div>
