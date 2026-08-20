HOW TO ADD YOUR OWN PHOTOS & SKETCHES
======================================

1. Drop your image file(s) in the matching subfolder:
   - Photos   -> public/gallery/photography/
   - Sketches -> public/gallery/sketching/
   Any name works, e.g. sunset-marina-beach.jpg

2. Open content/site-data.ts and find the `hobbies` array.

3. For "Photography" or "Sketching", add a new item to that category's
   `items` array:

     {
       title: "Sunset at Marina Beach",
       image: "/gallery/photography/sunset-marina-beach.jpg",
       caption: "Shot on a Sunday evening walk.",
       date: "Aug 2026",
     },

   (use "/gallery/sketching/..." for sketches)

4. Remove the placeholder item once you have at least one real photo/sketch
   in that category (or leave it — it just says "add your first photo").

5. Commit and push. The GitHub Action rebuilds the site automatically.

That's it — this page is designed to be updated often.
