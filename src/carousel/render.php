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

// The track has already rendered, and records how many slides it holds. It is
// either Carousel Slides or a Post Template; see interactive_carousel_tag_post_template().
$total = 0;
$tags  = new WP_HTML_Tag_Processor( $content );
while ( $tags->next_tag() ) {
	if ( null !== $tags->get_attribute( 'data-total' ) ) {
		$total = (int) $tags->get_attribute( 'data-total' );
		break;
	}
}

$wrapper = get_block_wrapper_attributes(
	array(
		'class'                => implode(
			' ',
			array_filter(
				array(
					$attributes['cropped'] ? '' : 'is-non-cropped',
					'fade' === $attributes['transition'] ? 'is-fade' : '',
				)
			)
		),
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
		'index'      => 0,
		'total'      => $total,
		'perView'    => $desktop,
		'step'       => $attributes['step'],
		'loop'       => $attributes['loop'],
		'transition' => $attributes['transition'],
	),
	'scm/carousel'
);
?>
<div <?php echo $wrapper; ?> data-wp-interactive="scm/carousel" <?php echo $context; ?> data-wp-init="callbacks.init">
	<?php echo $content; ?>
</div>
