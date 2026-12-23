# PeepSticker

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

The planned MVP stores editable objects in a JSON scene graph. SVG composes static layers, Canvas 2D supplies textures and PNG export, and WebGL is optional for specialized effects. The application framework is undecided.

## Users

Parents and pet owners making personal story stickers and lock-screen wallpapers.

## Product Purpose

Turn a few keywords into a layered sticker or wallpaper with blank face openings. Choose a single subject, a pair or a four-panel layout by intent, not just headcount. Validate the template on its own before integrating real photographs.

## Capabilities and Constraints

Keep text, decorations, characters and face slots independently addressable. Reserve the top 25–35% of lock-screen layouts for the clock. Basic static templates must not require WebGL or an image-generation service.

Demo 04 is a specialized Three.js and GLSL study of a golden autumn wallpaper, particularly the plush hood at close range. Provide a zoomable preview and a PNG. Do not use generated or embedded source photographs for the scene.

## Evidence on Hand

[First-stage scope and rendering decisions](./.spec/MVP_DECISIONS.md)

[Code rendering feasibility report](./.spec/RENDERING_VALIDATION.md)

[Autumn lighting and composition reference](./4cda8cf2314d9e1df6aa67d1c8806d23.jpg)
