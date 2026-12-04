<?php
/**
 * Server-side counterpart of the store in src/carousel/view.js, so the first
 * paint matches what the browser will hydrate. The server can't know the
 * viewport width, so it renders the desktop layout.
 *
 * @package InteractiveCarousel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Converts a block gap attribute into a CSS value for --scm-carousel-gap.
 *
 * @param mixed $gap A CSS value, a spacing preset, or an array of them.
 * @return string Empty when there is no usable value.
 */
function interactive_carousel_gap( $gap ) {
	// Grid layouts store separate gaps; the carousel only needs the columns'.
	if ( is_array( $gap ) ) {
		$gap = $gap['left'] ?? $gap['top'] ?? '';
	}
	if ( ! is_string( $gap ) || '' === $gap ) {
		return '';
	}
	if ( 0 === strpos( $gap, 'var:preset|spacing|' ) ) {
		$gap = 'var(--wp--preset--spacing--' . _wp_to_kebab_case( substr( $gap, 19 ) ) . ')';
	}
	if ( preg_match( '/[;{}\\\\<>]/', $gap ) ) {
		return '';
	}
	// A unitless zero is invalid inside calc().
	return '0' === $gap ? '0px' : $gap;
}

/**
 * Gives every Post Template the slide count and gap a carousel needs, so a
 * Query Loop inside a Carousel can act as its slides. Outside a carousel the
 * attributes do nothing.
 *
 * @param string $content Block markup.
 * @param array  $block   Parsed block.
 * @return string
 */
function interactive_carousel_tag_post_template( $content, $block ) {
	$tags = new WP_HTML_Tag_Processor( $content );
	if ( ! $tags->next_tag( array( 'class_name' => 'wp-block-post-template' ) ) ) {
		return $content;
	}
	$tags->set_bookmark( 'template' );

	$total = 0;
	while ( $tags->next_tag( array( 'class_name' => 'wp-block-post' ) ) ) {
		++$total;
	}
	$tags->seek( 'template' );
	$tags->set_attribute( 'data-total', (string) $total );

	$gap = interactive_carousel_gap( $block['attrs']['style']['spacing']['blockGap'] ?? '' );
	if ( $gap ) {
		$style = rtrim( (string) $tags->get_attribute( 'style' ), '; ' );
		$tags->set_attribute( 'style', ltrim( $style . ';--scm-carousel-gap:' . $gap, ';' ) );
	}

	return $tags->get_updated_html();
}
add_filter( 'render_block_core/post-template', 'interactive_carousel_tag_post_template', 10, 2 );

/**
 * Clamps a "slides per view" value.
 *
 * @param mixed $value Attribute value.
 * @return int
 */
function interactive_carousel_per_view( $value ) {
	return min( 8, max( 1, (int) $value ) );
}

/**
 * Returns the slide indexes the carousel can rest on when using the arrows.
 *
 * @param array $context Carousel context.
 * @return int[]
 */
function interactive_carousel_get_stops( $context ) {
	$max   = max( 0, $context['total'] - $context['perView'] );
	$step  = 'slide' === $context['step'] ? 1 : $context['perView'];
	$stops = array();

	for ( $i = 0; $i < $max; $i += $step ) {
		$stops[] = $i;
	}
	$stops[] = $max;

	return $stops;
}

/**
 * Registers the initial state shared by all carousels on the page.
 */
function interactive_carousel_register_state() {
	static $registered = false;
	if ( $registered ) {
		return;
	}
	$registered = true;

	$i18n = array(
		'slides'     => __( 'Slides', 'interactive-carousel' ),
		/* translators: %d: slide number. */
		'goToSlide'  => __( 'Go to slide %d', 'interactive-carousel' ),
		/* translators: %d: page number. */
		'goToPage'   => __( 'Go to page %d', 'interactive-carousel' ),
		/* translators: 1: slide number, 2: number of slides. */
		'slideLabel' => __( '%1$d of %2$d', 'interactive-carousel' ),
		/* translators: 1: current page, 2: number of pages. */
		'progress'   => __( 'Page %1$d of %2$d', 'interactive-carousel' ),
	);

	$context = function () {
		// Defaults cover a control rendered outside a carousel.
		return wp_interactivity_get_context( 'scm/carousel' ) + array(
			'total'   => 0,
			'perView' => 1,
			'step'    => 'page',
			'loop'    => false,
			'target'  => 'slide',
		);
	};

	wp_interactivity_state(
		'scm/carousel',
		array(
			'i18n'           => $i18n,
			// The server always renders the first position.
			'currentPage'    => 1,
			'pageCount'      => function () use ( $context ) {
				return count( interactive_carousel_get_stops( $context() ) );
			},
			'progressLabel'  => function () use ( $context, $i18n ) {
				return sprintf( $i18n['progress'], 1, count( interactive_carousel_get_stops( $context() ) ) );
			},
			'isStatic'       => function () use ( $context ) {
				$ctx = $context();
				return $ctx['total'] <= $ctx['perView'];
			},
			'isPrevDisabled' => function () use ( $context ) {
				return ! $context()['loop'];
			},
			'isNextDisabled' => function () use ( $context ) {
				$ctx = $context();
				return ! $ctx['loop'] && $ctx['total'] <= $ctx['perView'];
			},
			'navItems'       => function () use ( $context, $i18n ) {
				$ctx     = $context();
				$by_page = 'page' === $ctx['target'];
				$indexes = $by_page
					? interactive_carousel_get_stops( array( 'step' => 'page' ) + $ctx )
					: ( $ctx['total'] > 0 ? range( 0, $ctx['total'] - 1 ) : array() );
				$items   = array();

				foreach ( $indexes as $i => $index ) {
					$items[] = array(
						'index'  => $index,
						'number' => $i + 1,
						'label'  => sprintf( $by_page ? $i18n['goToPage'] : $i18n['goToSlide'], $i + 1 ),
					);
				}
				return $items;
			},
			'isItemCurrent'  => function () use ( $context ) {
				$ctx   = $context();
				$index = $ctx['item']['index'];
				return 'page' === $ctx['target'] ? 0 === $index : $index < $ctx['perView'];
			},
		)
	);
}
