HOW TO ADD YOUR BOOK PAGE IMAGES
==================================

1. Place your book page images in this directory (/public/books/)
   - Name them: page1.jpg, page2.jpg, page3.jpg, etc.
   - Or use a subfolder for each book: /public/books/my-book/page1.jpg

2. Update the book data in: src/data/bookData.ts
   - Change imageUrl paths to match your image filenames
   - Add more pages as needed
   - Configure interactive button overlays if desired

3. Image Guidelines:
   - Use JPG or PNG format
   - Recommended size: 1920x1080 or 1200x1600 (landscape or portrait)
   - Keep file sizes reasonable (under 500KB per image for fast loading)

4. Button Overlays (Optional):
   - Add clickable areas to your pages
   - Define position using percentage (x, y, width, height)
   - Example: { x: 50, y: 30, width: 20, height: 15, action: "next", label: "Continue" }

For more details, see the book data structure in src/data/bookData.ts
