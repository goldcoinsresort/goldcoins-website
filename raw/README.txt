PUT PHOTOGRAPHS HERE
====================

1. Open PHOTO-BRIEF.md in the project root. It lists every photograph the
   website needs, grouped by folder, with the exact file name for each.

2. Create the folder you need inside this one, e.g.  raw/day-outing/

3. Put the photographs in it. Two ways, both work:

   BEST  — rename each file to the name the brief gives, e.g.
           raw/day-outing/guests-swimming-pool-rain-dance-session.jpg

   FINE  — drop them in straight off the camera with any names. The script
           assigns them to that folder's empty slots in alphabetical order
           and prints exactly what it did so you can check.

   EXACT — create raw/mapping.csv with lines like:
           IMG_4471.JPG,day-outing/guests-swimming-pool-rain-dance-session

4. Run:   npm run media

   It renames everything, strips camera metadata, and generates AVIF, WebP
   and JPEG at four sizes each. Then run  npx astro build  and the photos
   appear on the site.

Send originals. Do NOT resize, crop or compress first. Never send photos
that have been through WhatsApp - it destroys the quality.
