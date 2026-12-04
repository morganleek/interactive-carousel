<?php
/**
 * @var array $attributes Block attributes.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$buttons = array(
	'previous' => array( __( 'Previous', 'interactive-carousel' ), 'actions.previous', 'state.isPrevDisabled', 'M15 5l-7 7 7 7' ),
	'next'     => array( __( 'Next', 'interactive-carousel' ), 'actions.next', 'state.isNextDisabled', 'M9 5l7 7-7 7' ),
);

if ( 'both' !== $attributes['show'] ) {
	$buttons = array_intersect_key( $buttons, array( $attributes['show'] => true ) );
}
?>
<div
	<?php echo get_block_wrapper_attributes(); ?>
	data-wp-interactive="scm/carousel"
	data-wp-bind--hidden="state.isStatic"
>
	<?php foreach ( $buttons as $direction => list( $label, $action, $disabled, $path ) ) : ?>
		<button
			type="button"
			class="scm-carousel-arrow is-<?php echo esc_attr( $direction ); ?>"
			aria-label="<?php echo esc_attr( $label ); ?>"
			data-wp-on--click="<?php echo esc_attr( $action ); ?>"
			data-wp-bind--aria-disabled="<?php echo esc_attr( $disabled ); ?>"
		>
			<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="<?php echo esc_attr( $path ); ?>" /></svg>
		</button>
	<?php endforeach; ?>
</div>
