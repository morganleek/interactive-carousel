<?php
/**
 * @var array $attributes Block attributes.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$numbers = 'numbers' === $attributes['appearance'];
$wrapper = get_block_wrapper_attributes(
	array(
		'class'      => $numbers ? 'has-numbers' : 'has-dots',
		'role'       => 'group',
		'aria-label' => __( 'Choose a slide', 'interactive-carousel' ),
	)
);
?>
<div
	<?php echo $wrapper; ?>
	data-wp-interactive="scm/carousel"
	<?php echo wp_interactivity_data_wp_context( array( 'target' => $attributes['target'] ) ); ?>
	data-wp-bind--hidden="state.isStatic"
>
	<template data-wp-each--item="state.navItems" data-wp-each-key="context.item.number">
		<button
			type="button"
			class="scm-carousel-nav-button"
			data-wp-on--click="actions.goToItem"
			data-wp-bind--aria-label="context.item.label"
			data-wp-bind--aria-current="state.isItemCurrent"
			data-wp-class--is-current="state.isItemCurrent"
			<?php echo $numbers ? 'data-wp-text="context.item.number"' : ''; ?>
		></button>
	</template>
</div>
