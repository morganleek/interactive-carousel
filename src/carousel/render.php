<?php
/**
 * @var array  $attributes Block attributes.
 * @var string $content    Inner blocks markup.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

interactive_carousel_register_state();

$mobile  = interactive_carousel_per_view( $attributes['slidesMobile'] );
$tablet  = interactive_carousel_per_view( $attributes['slidesTablet'] );
$desktop = interactive_carousel_per_view( $attributes['slidesDesktop'] );

// The slides block has already rendered; it records how many slides it holds.
$total = 0;
$tags  = new WP_HTML_Tag_Processor( $content );
if ( $tags->next_tag( array( 'class_name' => 'wp-block-scm-carousel-slides' ) ) ) {
	$total = (int) $tags->get_attribute( 'data-total' );
}

$wrapper = get_block_wrapper_attributes(
	array(
		'class'                => $attributes['cropped'] ? '' : 'is-non-cropped',
		'style'                => sprintf(
			'--scm-carousel-mobile:%d;--scm-carousel-tablet:%d;--scm-carousel-desktop:%d;',
			$mobile,
			$tablet,
			$desktop
		),
		'role'                 => 'region',
		'aria-roledescription' => __( 'carousel', 'interactive-carousel' ),
		'aria-label'           => '' !== $attributes['label'] ? $attributes['label'] : __( 'Carousel', 'interactive-carousel' ),
	)
);

$context = wp_interactivity_data_wp_context(
	array(
		'index'   => 0,
		'total'   => $total,
		'perView' => $desktop,
		'step'    => $attributes['step'],
		'loop'    => $attributes['loop'],
	),
	'scm/carousel'
);
?>
<div <?php echo $wrapper; ?> data-wp-interactive="scm/carousel" <?php echo $context; ?>>
	<?php echo $content; ?>
</div>
