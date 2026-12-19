# A Christmas Wish for You, Julie ❤️

Created with love by **James Traigo**.

Open the envelope, visit the five chapters in any order, then choose **Until Our Next Christmas** for the final letter and hug. The whole story runs in one HTML document. There is no build step, package installation, account, or database.

## Make it yours

1. Extract the ZIP first. Open the folder containing `index.html` in VS Code.
2. Replace the four files below. Keep their names, including the lowercase extensions. On Windows, turn on file name extensions in Explorer to avoid endings such as `.jpg.jpg`.
3. Start the site and check every memory and the song before sharing.

| Replace this file | What to add |
| --- | --- |
| `assets/images/photo1.jpg` | First picture, captioned “Your smile” |
| `assets/images/photo2.jpg` | Second picture, captioned “A little moment” |
| `assets/images/photo3.jpg` | Third picture, captioned “You and me” |
| `assets/music/christmas-song.mp3` | Your one MP3 song |

The three JPEGs are intentional 1×1 blanks. The page shows a decorated frame until a real picture loads. Export the photos as actual JPEG files. Portrait photos around 1200 × 1500 pixels work well. The frames crop to 4∶5, and the opened note shows the full photo. For a better crop you can change `object-position` for a particular image in `style.css`. Add accurate descriptions to the three `alt` attributes in the gallery after choosing the photos.

The included MP3 is a 54-second original music-box waltz called *Little Lights*. It is a working placeholder. Overwrite it with your song. Keep only one MP3. Use music and pictures you have permission to share.

## Run locally

For a quick look, double-click `index.html` in the extracted folder. To test saved answers reliably, serve the folder over HTTP. File URL storage behavior differs by browser.

- **VS Code** — Use the Live Server extension and choose **Open with Live Server** on `index.html`.
- **Windows with Python** — In the VS Code terminal, run `py -m http.server 8000 --bind 127.0.0.1`.
- **macOS or Linux with Python** — Run `python3 -m http.server 8000 --bind 127.0.0.1`.

For either Python command, visit [the local site](http://127.0.0.1:8000/) and press Ctrl+C in the terminal when finished.

## Customize the story

| File | Where to edit |
| --- | --- |
| `index.html` | Page title, greeting, captions, the paragraphs in `#words`, question, wish, and ending. Keep one paragraph per letter block. |
| `script.js` | The `memories` list, `secrets` notes, and `replies` for the four choices. The reading speed is in `writeWord()`, in milliseconds. Change `song.volume` between 0 and 1 for the starting volume where supported. |
| `style.css` | Color and font variables at the top, responsive rules and keyframes near the bottom. |
| `assets/art/` | Background paintings for wide and tall screens, the sealed envelope, and the heart icon. These are separate from the three photo slots. |

Changing the village paintings may also require adjusting `wideLamps` and `tallLamps` in the script. Their coordinates are fractions of each painting's width and height.

### A few details to try

- Tap the envelope or red invitation to start. A single audio element loops across chapters. The music control also allows explicit manual play. If a browser blocks playback, tap **Play music**. Check the exact MP3 filename if no song plays.
- Use **Menu** to return to the five chapters. **Restart** returns to the opening scene and preserves any saved response.
- The snowflake in the top corner pauses or resumes motion. The site honors the device’s reduced-motion setting and displays the full letter immediately in that mode.
- In the letter, try **Pause reading**, **Resume reading**, **Show full letter**, and **Read again**. The text follows new lines until you scroll manually. A screen reader can read the full letter from the start.
- The hidden notes are in the heart beside the entrance tree, the menu ornament, the snowflake above the gallery, the little gift on the letter, and the star in the wish. **Secret Christmas Messages** also opens each one directly.
- Use Tab and Enter or Space to operate buttons. Escape closes a note or the hug and can return from a chapter to the menu.

### Julie's privacy

Every chapter is available whether or not Julie answers. Choosing an answer replaces her earlier choice on that browser. Her optional writing is saved only when she selects **Save note here**. **Clear answer & note** asks for a second click before clearing both.

The site stores the answer, saved writing, and discovered notes in `localStorage` under `james-christmas-julie.v1.`. It never sends a response, notifies James, or includes a response in a URL. Anyone who can open the same browser profile and website may see what was saved. Private browsing, clearing site data, changing the domain, or switching devices may make the saved information unavailable. If storage is blocked, the story still works within the current page.

## Deploy the extracted folder on Vercel

This is a personal story. Check the hosting access settings before adding personal photos or sharing a link. A private source repository does not by itself restrict who can view a deployed site. The page asks search engines not to index it, but the page has no password or access controls of its own.

### From GitHub

1. Put the extracted project files in a repository, preferably a private one. Keep `index.html`, `style.css`, `script.js`, and `assets/` together. Upload the files themselves, not the ZIP.
2. Sign in at [Vercel](https://vercel.com/new), import the repository and select the folder containing `index.html` as the **Root Directory**.
3. Choose **Other** as the Framework Preset. Enable the **Build Command** override and leave the command empty. Keep **Output Directory** at the project root (`.`). There are no install commands or environment variables to set up.
4. Choose **Deploy**. Open the deployment on a phone, tap the red invitation, and verify each photo and the music. Review visibility before sending anyone the link. Commit replacement files to the connected branch when you update the site.

### From the terminal

With Node.js and npm installed, open a terminal in the extracted folder. When you are ready to publish, run `npx vercel --prod`. Follow the account and project prompts. Select the current folder and the same static settings described above. Run the command again after changing your files.

See Vercel’s [static build settings](https://vercel.com/docs/builds/configure-a-build) and [deployment command](https://vercel.com/docs/cli/deploy).

## Included assets

- [GSAP 3.14.2](https://gsap.com/standard-license/) is bundled in `assets/vendor/gsap.min.js` with its license header. If it fails to load, native CSS and browser animation APIs handle transitions. Snow, lights and particle effects use lightweight Canvas 2D.
- Cormorant Garamond, Great Vibes and Manrope are served locally as WOFF2 files. The SIL Open Font License notices are in `assets/fonts/`.
- The winter village and letter are original illustrations for this site, made using built-in image generation. The heart icon and music-box track were made for the project. No couple photos are included.

<details>
<summary>Illustration files and original prompts</summary>

**`assets/art/noel.webp`**

Use case: illustration-story. Create a spectacular, gorgeous cinematic edge-to-edge winter wonderland panorama background illustration in wide 16:9 landscape aspect ratio for a romantic Christmas interactive storybook. FULL BLEED, no text or lettering anywhere, no logo, no interface. An elegant, immersive, exquisitely hand painted realistic digital matte painting of a magical Alpine Christmas village on a still, snowy midnight under a very deep sapphire and midnight navy-blue sky. High contrast, emotionally warm, crisp sparkling detailed brushwork, glowing painterly atmosphere with delicate glints of golden light. Composition is critical: the middle of the frame is uncluttered dark navy open negative space up to about 72% of height, just soft atmospheric blue starlit sky fading to hazy layers of midnight-blue snow-covered forested alpine mountain silhouettes and a valley on the low horizon. Keep this center dark, quiet, and almost empty for a title to be overlaid later. All bold bright subjects are on the far SIDES. On the RIGHT side, an absolutely beautiful iconic single big luxuriant snowy deep evergreen CHRISTMAS TREE fully visible, spanning x=67%–99%, its radiant luminous gold five-point Christmas star exactly near x=83% y=17%, tree base at y=88%. It is thickly dusted with snow and lavishly decorated with glowing warm-gold fairy lights winding round and round in graceful scalloped swags, glints, vivid crimson red baubles, a few little red velvet bows and gold ornaments. Beautiful rich ruby-red presents tied with gold ribbons on snow at its feet. To the far LEFT, a picturesque cozy group of highly detailed charming European timber chalets with snowy steep roofs draped in warm golden Christmas lights and glowing amber windows, church steeple behind them, a warm iron lantern streetlight with red ribbon and holly by a snow laden wooden fence, snowbanks, dark firs coating the left edge. Left buildings stay in lower left quarter. A meandering snowy path winds inwards through the lower foreground from bottom center towards the little distant town lights, cool blue shadows and soft warm pools of lamplight on the snow. The snow ground takes ONLY the bottom 20%. A few very close near-black snow-dusted evergreen boughs with small golden fairy light bulbs just peek into the extreme upper corners to frame sky. Subtle sparsely falling snow and tiny pinprick stars. Intimate, enchanting, a beautiful Christmas card come to life. Balanced deep saturated blues with luminous golden amber and ruby. NO moon, no aurora, NO bright white sky, NO bright areas in center, no characters or animals, no people, no writing or border.

**`assets/art/noel-tall.webp`** — made with the wide village as the reference.

Recompose the supplied artwork into a very TALL 9:19.5 portrait phone wallpaper version of the exact same scene. It is for the background of a Christmas storybook website. Preserve the magical midnight navy blue painted Christmas village, street lamp, warm window lights, rich golden garlands, red baubles and presents, and this same spectacular star-topped decorated tree, but move ALL landscape and foreground objects DOWN INTO THE BOTTOM THIRD: make the Christmas tree a lot smaller, rooted on the snowy ground at bottom right near x=80% y=95%, the star on its tip must be as low as y=68% of the canvas height (well below halfway down). Snow covered cozy chalets, ornate lamppost and glowing village on the lower left. Mountains start only at y=77%. Keep all the main scene details near the bottom. The top 67% of this phone image should be deep dark night blue negative space with sparse pinprick stars, for adding text later. At the VERY top left and right edges some detailed fir boughs dusted with snow and decorated with tiny twinkling warm Christmas fairy light garlands extend in at the corners to frame the night sky. Gorgeous painterly illustrated finish. No type, no letters, no logo, no people, no layout or interface, no moon, no northern lights. Full bleed portrait image with an enormous expansive empty deep midnight navy-blue sky comprising most of the composition.

**`assets/art/letter.webp`**

Use case: illustration-story. A single isolated small romantic Christmas letter, illustrated like a precious object from a luxuriously painted vintage Christmas book, on real transparent background for a storybook website. Wide 3:2 landscape composition, close centered tightly framed. Straight-on, front view, perfectly horizontal. A beautiful CLOSED rectangular cream ivory parchment envelope with a triangular folded down flap, thin glistening gold double rule on the edges, finely textured paper, soft golden edges, a large dimensional crimson red shiny circular wax seal with an embossed little heart symbol in its center exactly where the flap meets the paper. One short, small evergreen sprig and a few bright red holly berries tucked BEHIND its upper left corner, another sprig and berries partly overlapping the bottom right corner, entirely within the frame. The rectangular envelope is the hero, takes up 82% of the width, two times as wide as it is high. Rich warm golden lamplight on the envelope. Tiny stylized sparkles glint on the gold edges. Detailed painterly rendering, rich and lifelike, elegant, bright and enchanting, dimensional shadows. No writing, no logos, no people, no text, no other objects, no ground shadows, no background or scenery, no surrounding glow, no border or frame, good crisp edges, transparent background.

</details>

