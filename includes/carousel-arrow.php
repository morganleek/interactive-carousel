<?php
/**
 * Markup shared by the Carousel Previous Arrow and Carousel Next Arrow blocks.
 *
 * @package InteractiveCarousel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Renders an arrow button. Call it while the arrow block is rendering, so the
 * wrapper attributes come from that block.
 *
 * @param string $direction 'previous' or 'next'.
 * @return string
 */
function interactive_carousel_arrow( $direction ) {
	$buttons = array(
		'previous' => array( __( 'Previous', 'interactive-carousel' ), 'actions.previous', 'state.isPrevDisabled', 'M15 5l-7 7 7 7' ),
		'next'     => array( __( 'Next', 'interactive-carousel' ), 'actions.next', 'state.isNextDisabled', 'M9 5l7 7-7 7' ),
	);
	list( $label, $action, $disabled, $path ) = $buttons[ $direction ];

	return sprintf(
		'<button type="button" %1$s aria-label="%2$s" data-wp-interactive="scm/carousel" data-wp-bind--hidden="state.isStatic" data-wp-on--click="%3$s" data-wp-bind--aria-disabled="%4$s"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="%5$s" /></svg></button>',
		get_block_wrapper_attributes( array( 'class' => 'scm-carousel-arrow is-' . $direction ) ),
		esc_attr( $label ),
		esc_attr( $action ),
		esc_attr( $disabled ),
		esc_attr( $path )
	);
}
