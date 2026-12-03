# ChrisWick UI/UX development standard

Reference sites are studied for transferable patterns, never copied source, assets or brand identity.

## Lifecycle
1. Research reference design, interaction, responsive behavior and constraints. Separate observed behavior from inferred implementation.
2. Define the original composition, semantic structure, interaction and performance targets.
3. Implement reusable React components, CSS layout primitives, image metadata and scoped motion hooks. Use native document flow; never introduce a nested gallery scrollbar without an explicit requirement.
4. Develop on a feature branch. Run npm ci, npm run build, npm run dev. Review the entire page in a browser.
5. Test keyboard and touch, reduced motion, image loading, category changes, viewer focus restoration, booking, navigation and public/private boundaries.
6. Check desktop 1920/1366, tablet 768, mobile 390 and 320 widths for overflow and layout shifts. Lighthouse mobile performance target 90+, LCP <=2.5s, CLS <=0.1, INP <=200ms (field metric).
7. Push feature branch, review Cloudflare preview if configured, and obtain visual approval before merging main. Verify production after merge.

## Reference
Mark Clennon: https://www.markclennon.com/ — image-first editorial composition and restrained navigation. Lenis was indicated by earlier supplied HTML; GSAP is our implementation choice, not a claim about the reference's internals.
MDN: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design

## CW-01
EditorialGrid owns layout; ResponsiveImage owns responsive image delivery; PhotoViewer owns dialog behavior; usePageMotion/useScrollReveal own motion and cleanup. Preserve photo variants, dimensions, alternative text and existing privacy boundaries. The client gallery is outside this change.

## Compact gallery sizing standard
Use four editorial positions per desktop row, three on tablet, two on mobile. Keep ordinary photographs below 360 CSS px wide and 420 CSS px tall on desktop, with lower height limits on smaller screens. Preserve native aspect ratios without cropping; full-size viewing belongs in the optional viewer. Never stretch a final image to fill an incomplete row. Append approved optimized assets to the public photography manifest; the grid automatically accommodates new entries. These are ChrisWick design targets, not measured dimensions from the reference website. Validate visually before merging.
