# Image Management Guide

## Adding Images to Your Angular App

### Method 1: Local Assets (Recommended)
1. Add your images to `angularapp/src/assets/` folder
2. Name them: event1.jpg, event2.jpg, event3.jpg, etc.
3. Use in code: `bannerImage: 'assets/event1.jpg'`

### Method 2: External URLs
1. Use direct image URLs
2. Example: `bannerImage: 'https://example.com/image.jpg'`

### Method 3: Dynamic Images
1. Store image URLs in a database
2. Load them dynamically from your API

## Current Event Images:
- Event 1: assets/event1.jpg
- Event 2: assets/event2.jpg  
- Event 3: assets/event3.jpg
- Event 4: assets/event4.jpg
- Event 5: assets/event5.jpg
- Event 6: assets/event2.jpg (reusing)

## Image Optimization Tips:
- Use WebP format for better compression
- Resize images to appropriate dimensions
- Compress images to reduce file size
- Use lazy loading for better performance

## Adding More Events:
1. Add new event object to events array in event.ts
2. Add corresponding image to assets folder
3. Update bannerImage property with new image path





