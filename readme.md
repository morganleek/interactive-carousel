# Interactive Carousel

- **Contributors:** Morgan Leek
- **Tags:** block, carousel, slider, interactivity-api
- **Requires at least:** 6.9
- **Requires PHP:** 7.4
- **Stable tag:** 1.3.0
- **License:** GPL-2.0-or-later
- **License URI:** https://www.gnu.org/licenses/gpl-2.0.html

A responsive carousel for the block editor, with separate blocks for arrows, progress and navigation. Powered by the WordPress Interactivity API.

## Description

Slides can contain any blocks. You choose how many appear at mobile, tablet and desktop widths, and place the controls anywhere inside the carousel.

Scrolling uses the browser's native scroll snapping, so swiping works without a slider library. Right-to-left languages and reduced motion preferences are supported.

## Blocks

| Block | Purpose |
| --- | --- |
| **Carousel** | The outer block, with the main settings. |
| **Carousel Slides** | The scrolling area. Sets the space between slides. Not used in a Post Carousel. |
| **Carousel Slide** | A single slide. |
| **Carousel Arrows** | Holds the previous and next arrows side by side. |
| **Carousel Previous Arrow** | Moves back. Can go inside Carousel Arrows or anywhere else in the carousel. |
| **Carousel Next Arrow** | Moves forward. Can go inside Carousel Arrows or anywhere else in the carousel. |
| **Carousel Progress** | The current position, such as `1/5`, with an editable separator. |
| **Carousel Navigation** | Dots or numbers that jump to a slide or page. |

## Installation

1. Copy the `interactive-carousel` folder, including `build`, to `wp-content/plugins`.
2. Activate **Interactive Carousel** on the Plugins screen.

## Usage

1. Insert a **Carousel** block. It starts with five slides and all three controls.
2. Use **Add slide** in the block toolbar to add more.
3. Adjust the carousel in the block sidebar:

| Setting | Options |
| --- | --- |
| **Slides per view** | 1 to 8 each for mobile, tablet and desktop. |
| **Cropping** | **Cropped** hides slides outside the slider. **Non Cropped** shows them up to the edges of the screen. |
| **Arrows move by** | A full page or one slide. Also sets what the progress block counts. |
| **Return to start at the end** | Arrows wrap around at either end. |
| **Accessible label** | Describes the carousel to screen readers. |

## Post Carousel

To show posts, insert **Post Carousel** (a version of Carousel) or put a **Query Loop** inside a Carousel in place of Carousel Slides. Each post becomes a slide, and all the controls and settings work the same.

- Choose the posts in the Query Loop's own settings. The carousel shows one page of results, so set **Items per page** to the number of slides you want.
- Set the space between posts with the Post Template's **Block spacing**.
- The Post Template's own layout setting (list or grid) is ignored inside a carousel.
- Query pagination blocks don't belong inside a carousel.
- In the editor, the dots and progress estimate the number of posts from **Items per page**.

## Frequently Asked Questions

### What are the breakpoints?

Mobile is up to 480px, tablet is up to 782px, and desktop is anything wider. To change them, edit `src/carousel/style.scss` and rebuild.

### What is a page?

One full view of slides. Five slides shown three at a time make two pages.

### Why are several navigation buttons highlighted?

With one button per slide, every slide in view is highlighted.

### Why have the controls disappeared?

They are hidden when all the slides already fit.

### Why are Non Cropped slides still cut off?

A parent block is probably using `overflow: hidden`.

## Development

Requires Node.js and npm.

```
npm install
npm run build
```

Use `npm start` to rebuild on change. Edit files in `src`; `build` is generated.

## Changelog

### 1.3.0

- The previous and next arrows are now separate blocks, each with its own colour, size and spacing. Carousel Arrows holds them.
- Existing Carousel Arrows blocks change to the new arrow blocks when the post is next edited, and keep working until then.

### 1.2.0

- Added the Post Carousel: a Query Loop can supply the slides.
- The carousel script now runs on the Carousel block, not Carousel Slides.

### 1.1.0

- Added the Cropped and Non Cropped options.
- Navigation can show a button for each slide or each page, and pages are now always full views.

### 1.0.0

- Initial release.
