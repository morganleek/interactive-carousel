<?php
// This file is generated. Do not modify it manually.
return array(
	'carousel' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'scm/carousel',
		'version' => '1.3.0',
		'title' => 'Carousel',
		'category' => 'design',
		'icon' => 'slides',
		'description' => 'A responsive slider with optional arrows, progress and navigation.',
		'textdomain' => 'interactive-carousel',
		'keywords' => array(
			'slider',
			'slideshow',
			'gallery'
		),
		'attributes' => array(
			'slidesMobile' => array(
				'type' => 'integer',
				'default' => 1
			),
			'slidesTablet' => array(
				'type' => 'integer',
				'default' => 2
			),
			'slidesDesktop' => array(
				'type' => 'integer',
				'default' => 3
			),
			'step' => array(
				'type' => 'string',
				'enum' => array(
					'page',
					'slide'
				),
				'default' => 'page'
			),
			'loop' => array(
				'type' => 'boolean',
				'default' => false
			),
			'transition' => array(
				'type' => 'string',
				'enum' => array(
					'slide',
					'fade'
				),
				'default' => 'slide'
			),
			'cropped' => array(
				'type' => 'boolean',
				'default' => true
			),
			'label' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'supports' => array(
			'anchor' => true,
			'html' => false,
			'align' => array(
				'wide',
				'full'
			),
			'interactivity' => true,
			'color' => array(
				'gradients' => true,
				'link' => true
			),
			'spacing' => array(
				'margin' => array(
					'top',
					'bottom'
				),
				'padding' => true
			)
		),
		'viewScriptModule' => 'file:./view.js',
		'editorStyle' => 'file:./index.css',
		'editorScript' => 'file:./index.js',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	),
	'carousel-arrows' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'scm/carousel-arrows',
		'version' => '1.3.0',
		'title' => 'Carousel Arrows',
		'category' => 'design',
		'icon' => 'leftright',
		'description' => 'Holds the previous and next arrows side by side.',
		'textdomain' => 'interactive-carousel',
		'ancestor' => array(
			'scm/carousel'
		),
		'supports' => array(
			'anchor' => true,
			'html' => false,
			'interactivity' => true,
			'color' => array(
				'background' => false,
				'text' => true
			),
			'spacing' => array(
				'margin' => array(
					'top',
					'bottom'
				),
				'blockGap' => true
			),
			'typography' => array(
				'fontSize' => true,
				'lineHeight' => true,
				'__experimentalFontFamily' => true,
				'__experimentalFontWeight' => true,
				'__experimentalDefaultControls' => array(
					'fontSize' => true
				)
			),
			'layout' => array(
				'allowSwitching' => false,
				'allowInheriting' => false,
				'allowVerticalAlignment' => false,
				'allowSizingOnChildren' => false,
				'default' => array(
					'type' => 'flex'
				)
			)
		),
		'editorScript' => 'file:./index.js',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php',
		'allowedBlocks' => array(
			'scm/carousel-previous',
			'scm/carousel-next'
		)
	),
	'carousel-nav' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'scm/carousel-nav',
		'version' => '1.3.0',
		'title' => 'Carousel Navigation',
		'category' => 'design',
		'icon' => 'ellipsis',
		'description' => 'Buttons that jump straight to a slide or page.',
		'textdomain' => 'interactive-carousel',
		'ancestor' => array(
			'scm/carousel'
		),
		'supports' => array(
			'anchor' => true,
			'html' => false,
			'interactivity' => true,
			'color' => array(
				'background' => false,
				'text' => true
			),
			'spacing' => array(
				'margin' => array(
					'top',
					'bottom'
				),
				'blockGap' => true
			),
			'typography' => array(
				'fontSize' => true,
				'lineHeight' => true,
				'__experimentalFontFamily' => true,
				'__experimentalFontWeight' => true,
				'__experimentalDefaultControls' => array(
					'fontSize' => true
				)
			),
			'layout' => array(
				'allowSwitching' => false,
				'allowInheriting' => false,
				'allowVerticalAlignment' => false,
				'allowSizingOnChildren' => false,
				'default' => array(
					'type' => 'flex'
				)
			)
		),
		'attributes' => array(
			'target' => array(
				'type' => 'string',
				'enum' => array(
					'slide',
					'page'
				),
				'default' => 'slide'
			),
			'appearance' => array(
				'type' => 'string',
				'enum' => array(
					'dots',
					'numbers'
				),
				'default' => 'dots'
			)
		),
		'editorScript' => 'file:./index.js',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	),
	'carousel-next' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'scm/carousel-next',
		'version' => '1.3.0',
		'title' => 'Carousel Next Arrow',
		'category' => 'design',
		'icon' => 'arrow-right-alt2',
		'description' => 'Moves the carousel forward.',
		'textdomain' => 'interactive-carousel',
		'keywords' => array(
			'arrow',
			'button'
		),
		'ancestor' => array(
			'scm/carousel'
		),
		'supports' => array(
			'anchor' => true,
			'html' => false,
			'interactivity' => true,
			'color' => array(
				'background' => false,
				'text' => true
			),
			'spacing' => array(
				'margin' => true
			),
			'typography' => array(
				'fontSize' => true,
				'__experimentalDefaultControls' => array(
					'fontSize' => true
				)
			)
		),
		'editorScript' => 'file:./index.js',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	),
	'carousel-previous' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'scm/carousel-previous',
		'version' => '1.3.0',
		'title' => 'Carousel Previous Arrow',
		'category' => 'design',
		'icon' => 'arrow-left-alt2',
		'description' => 'Moves the carousel back.',
		'textdomain' => 'interactive-carousel',
		'keywords' => array(
			'arrow',
			'button'
		),
		'ancestor' => array(
			'scm/carousel'
		),
		'supports' => array(
			'anchor' => true,
			'html' => false,
			'interactivity' => true,
			'color' => array(
				'background' => false,
				'text' => true
			),
			'spacing' => array(
				'margin' => true
			),
			'typography' => array(
				'fontSize' => true,
				'__experimentalDefaultControls' => array(
					'fontSize' => true
				)
			)
		),
		'editorScript' => 'file:./index.js',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	),
	'carousel-progress' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'scm/carousel-progress',
		'version' => '1.3.0',
		'title' => 'Carousel Progress',
		'category' => 'design',
		'icon' => 'editor-ol',
		'description' => 'Shows the current page, such as 1/5.',
		'textdomain' => 'interactive-carousel',
		'ancestor' => array(
			'scm/carousel'
		),
		'supports' => array(
			'anchor' => true,
			'html' => false,
			'interactivity' => true,
			'color' => array(
				'background' => true,
				'text' => true
			),
			'spacing' => array(
				'margin' => array(
					'top',
					'bottom'
				),
				'padding' => true
			),
			'typography' => array(
				'fontSize' => true,
				'lineHeight' => true,
				'__experimentalFontFamily' => true,
				'__experimentalFontWeight' => true,
				'__experimentalDefaultControls' => array(
					'fontSize' => true
				)
			)
		),
		'attributes' => array(
			'separator' => array(
				'type' => 'string',
				'default' => '/'
			)
		),
		'editorScript' => 'file:./index.js',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	),
	'carousel-slide' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'scm/carousel-slide',
		'version' => '1.3.0',
		'title' => 'Carousel Slide',
		'category' => 'design',
		'icon' => 'cover-image',
		'description' => 'A single slide. Add any blocks inside it.',
		'textdomain' => 'interactive-carousel',
		'parent' => array(
			'scm/carousel-slides'
		),
		'supports' => array(
			'anchor' => true,
			'html' => false,
			'reusable' => false,
			'interactivity' => true,
			'color' => array(
				'gradients' => true,
				'link' => true,
				'heading' => true,
				'button' => true
			),
			'background' => array(
				'backgroundImage' => true,
				'backgroundSize' => true
			),
			'dimensions' => array(
				'minHeight' => true
			),
			'shadow' => true,
			'spacing' => array(
				'padding' => true,
				'blockGap' => true
			),
			'typography' => array(
				'fontSize' => true,
				'lineHeight' => true
			),
			'__experimentalBorder' => array(
				'color' => true,
				'radius' => true,
				'style' => true,
				'width' => true
			),
			'layout' => array(
				'allowSwitching' => true,
				'default' => array(
					'type' => 'default'
				)
			)
		),
		'editorScript' => 'file:./index.js',
		'render' => 'file:./render.php'
	),
	'carousel-slides' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'scm/carousel-slides',
		'version' => '1.3.0',
		'title' => 'Carousel Slides',
		'category' => 'design',
		'icon' => 'images-alt2',
		'description' => 'The scrolling area that holds the slides.',
		'textdomain' => 'interactive-carousel',
		'ancestor' => array(
			'scm/carousel'
		),
		'allowedBlocks' => array(
			'scm/carousel-slide'
		),
		'supports' => array(
			'html' => false,
			'reusable' => false,
			'lock' => false,
			'interactivity' => true,
			'spacing' => array(
				'blockGap' => true,
				'__experimentalSkipSerialization' => array(
					'blockGap'
				),
				'__experimentalDefaultControls' => array(
					'blockGap' => true
				)
			)
		),
		'editorScript' => 'file:./index.js',
		'render' => 'file:./render.php'
	)
);
