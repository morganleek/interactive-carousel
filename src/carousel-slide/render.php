<?php
/**
 * @var string $content Inner blocks markup.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
// The "1 of 5" label is added by callbacks.init, which knows the position.
?>
<div <?php echo get_block_wrapper_attributes( array( 'role' => 'group', 'aria-roledescription' => __( 'slide', 'interactive-carousel' ) ) ); ?>>
	<?php echo $content; ?>
</div>
