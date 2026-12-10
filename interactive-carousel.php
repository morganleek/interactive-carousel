<?php
/**
 * Plugin Name:       Interactive Carousel
 * Description:       Carousel slider with separate arrow, progress and navigation blocks, powered by the Interactivity API.
 * Version:           1.3.0
 * Requires at least: 6.9
 * Requires PHP:      7.4
 * Author:            Morgan Leek
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       interactive-carousel
 *
 * @package InteractiveCarousel
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

require_once __DIR__ . '/includes/carousel-state.php';
require_once __DIR__ . '/includes/carousel-arrow.php';

/**
 * Registers every block listed in the build manifest.
 */
function interactive_carousel_register_blocks() {
	wp_register_block_types_from_metadata_collection( __DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php' );
}
add_action( 'init', 'interactive_carousel_register_blocks' );
