# Colour and logo refresh
- [x] Change palette and fish logo without changing the layout.
- [x] Match 3D scene colours and browser icon to the new palette.
- [x] Verify desktop and mobile rendering and existing tests (7 passed; no page errors or horizontal overflow).

# Real restaurant photos
- [x] Upload all ten supplied photos and use them in the gallery.
- [x] Replace matching home and story photos without changing layout, colours, logo or 3D scenes.
- [x] Verify all ten photos load, gallery viewing and filtering work, 3D remains visible, and desktop/mobile pages have no horizontal overflow (7 tests passed).

# AI photo sharpening
- [x] Enhance the ten original uploads, retaining original faces and uncertain lettering; use conventional sharpening for the menu to avoid invented prices.
- [x] Inspect results and use suitable enhancements in place of the small originals; disclose AI enhancement in the footer.
- [x] Check photo loading and desktop/mobile appearance: all ten photos load, lightbox and filters work, no page errors or horizontal overflow; 7 existing tests pass.

# Desktop shop-front section
- [x] Fit the shop-front photo to the full scene width without stretching or empty space.
- [x] Keep the neon lettering separate from the real storefront signage; verified at 1440px, 1920px, 390px, after resizing, and with reduced motion. No page errors or horizontal overflow; 7 tests pass.

# Empty patterned area above the footer
- [x] Restore the text and order buttons hidden by the wallpaper mask; wallpaper must never hide words or buttons. Read all uses: home decoration, final order section, shared footer, shared headings on Menu/Story/Gallery/Visit, and loading screen. All now use the corrected decorative-only mask.
- [x] Check the bottom of the home page and menu heading on desktop and mobile: visible order buttons and footer content, no horizontal overflow or page errors; build OK and 7 tests pass.

# Remove visible disclaimers
- [x] Remove the footer demo/photo disclaimer block and floating demo badge across all pages; preserve other content and noindex.
- [x] Verify Home, Menu, Story, Gallery and Visit at 1920px and 390px: disclaimers absent, contact information preserved and noindex unchanged; build OK and 7 tests pass.
