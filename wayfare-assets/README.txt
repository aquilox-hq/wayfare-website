Wayfare landing page: hero and footer visuals
=============================================

svg/hero-back.svg      Hero background layer: sky, clouds, balloons, plane, mountains, lake.
svg/hero-front.svg     Hero foreground layer (transparent): hills, pines, path, hiker. Sits IN FRONT of the app window.
svg/footer-scene.svg   Footer pixel scene: dithered sky, globe, clouds, city lights.
svg/footer-overlay.svg Footer network layer (transparent): animated dotted routes, glowing packets, device icons, "201 Created" pill. Uses JetBrains Mono for the pill text.
svg/footer-full.svg    footer-scene + footer-overlay combined in one file.
png/                   The original pixel-art PNGs (350 x 240 px) for each scene.

All artwork is 350 x 240 pixel-art cells. Each SVG has viewBox 0 0 350 240 (overlay and
full: 0 0 1400 960), so scale by 4 for 1:1 with the page (1400 x 960).

Layer order, hero (back to front):
  hero-back  ->  app window mockup (z-index 2)  ->  hero-front (z-index 3)  ->  white/page-colour fade at the bottom  ->  nav and headline

Suggested CSS
  Hero:    position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:78% 100%;
           (hero container height 960px, overflow hidden)
  Footer:  position:absolute; left:0; bottom:0; width:100%; height:auto;   (container width = 1400 gives a 960px tall scene)
           Put footer-overlay.svg on top with the same rules, or use footer-full.svg alone.
  Page colour behind the footer: #f4f6fb (footer background #f3f5f9).

Pixel art: add image-rendering:pixelated when using the PNGs. The SVGs already use
shape-rendering="crispEdges".

Note: footer-scene.svg is about 1.2 MB because the sky is dithered; use the PNG if size matters.
