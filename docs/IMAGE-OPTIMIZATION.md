# Website image delivery

Studio Upload (`/studio-upload`) stores originals byte for byte in private R2 storage. Upload from the production Worker domain using the studio owner account. Use Create public link to share a supported image at full resolution, and Unpublish to disable that link. Originals can include location and camera metadata. Uploading and publishing individual links do not update curated gallery pages.

The following limits apply to optimized static assets committed to GitHub. They do not apply to Studio Upload.

- Export WebP (preferred) or JPEG, sRGB, maximum 2400 pixels on the longest edge, original aspect ratio, no upscaling.
- JPEG quality: 85%. For WebP, tune quality visually to meet the size target.
- Full portfolio images: 300 KB–1 MB target; never exceed 1 MB for a new web photograph. Smaller files are acceptable when quality is preserved.
- Lowercase filenames without spaces; retain original camera files separately.
- Strip GPS and unnecessary EXIF metadata after applying orientation and converting color to sRGB.
- Generate 600–800 px thumbnails (50–150 KB target) and 1200–1600 px previews where appropriate; full images preferably 300–800 KB.
- Use responsive srcset/sizes, intrinsic dimensions and lazy loading below the fold; prioritize the main above-fold image.
- Cache public versioned image assets appropriately; never apply public caching to private client assets.
- Before publishing, check image quality, dimensions, file sizes, mobile layout, all image URLs, gallery access controls and run npm run build. Verify the Cloudflare deployment afterward.

These requirements apply to future uploads. All new public photography assets must be placed under `public/assets/photography/`. The prebuild validator enforces format, filename, 1 MB ceiling, 2400 px maximum and removal of EXIF/XMP metadata in this directory. Other locations and private storage require separate validation. Responsive variants, visual quality, sRGB, lazy loading, caching and privacy remain mandatory review requirements; the validator does not prove them. Do not move private images into this public directory.

The Destiny XVI Sweet Sixteen gallery serves the JPEG exports from `Destiny_Sweet_16_4096px.zip` at their original file size and resolution. These exports still pass the filename, format, and metadata checks.

For Destiny XVI additions, use the exact files the owner attaches for the gallery. Copy JPEGs byte for byte into `public/assets/photography/destiny-xvi/as-supplied/` and use the same file for display and download. Preserve the encoding, dimensions, and embedded metadata. The build validates the filename and JPEG structure for these uploads.
