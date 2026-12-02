# Shared Branding Specification

## Identity and intended direction

`curltechllc.com` represents CurlTech LLC and uses the commercial identity for services, project evidence, and contact. `gregcurl.dev` represents Greg Curl’s professional work and has its own site identity. Share approved guidance and asset files directly across the two repositories without adding a shared software dependency.

Navy, copper, and silver are the intended brand direction. Exact colors, their roles in each appearance, and shared typography need owner approval. The commercial values below record the current implementation.

## Verified commercial assets

All four checked-in files in [public/brand](../public/brand/) are RGBA PNGs. Usage is drawn from [app/layout.tsx](../app/layout.tsx) and the app source.

| Asset | Dimensions | Current use |
| --- | --- | --- |
| `curltech-wordmark.png` | 476 × 157 | Header brand with “CurlTech” alternative text |
| `curltech-seal.png` | 402 × 388 | Decorative header image with empty alternative text |
| `curltech-icon-square.png` | 512 × 512 | Open Graph and Twitter image metadata |
| `curltech-data-mark.png` | 380 × 178 | Tracked asset with no app reference found |

The inspected source has no favicon declaration or tracked favicon. Before standardizing assets, confirm authoritative originals, asset rights, permitted logo placements and light and dark variants, and which marks the professional site may use. Approve favicon and social imagery for each site. Check favicon legibility at browser-tab size and social image crops in previews.

## Verified commercial styling

[app/globals.css](../app/globals.css) uses the installed serif stack `Iowan Old Style`, `Palatino Linotype`, `Book Antiqua`, `Palatino`, `Georgia`, `serif`. The layout uses fluid headings, gradient backgrounds, translucent rounded panels, primary and secondary buttons, and responsive navigation.

| CSS token | Light | Dark |
| --- | --- | --- |
| `--background` | `#ece5d8` | `#141719` |
| `--background-soft` | `#f8f4eb` | `#1a2024` |
| `--foreground` | `#1f1d19` | `#ece7de` |
| `--muted` | `#665f52` | `#b4ab9d` |
| `--accent-contrast` | `#f7f4ee` | `#edf1f3` |

The commercial app starts from the system appearance preference when no saved preference exists, provides a theme toggle, and rotates among five accents. The table records the current accent pairs. The stylesheet is the reference for the remaining tokens, including translucent surfaces and borders.

| Accent | `--accent` | `--accent-strong` |
| --- | --- | --- |
| Blue | `#46627b` | `#304758` |
| Slate | `#58646d` | `#404a52` |
| Forest | `#426255` | `#2d473d` |
| Amber | `#8a6b3f` | `#654b28` |
| Rust | `#815449` | `#5f3b32` |

## Accessibility and approval

Apply WCAG 2.2 AA contrast requirements to rendered combinations in each supported appearance and accent. Use at least 4.5:1 for normal text, 3:1 for large text, and 3:1 against adjacent colors for visual information needed to identify controls and states. Check actual backgrounds, including gradients and translucent panels. Preserve keyboard navigation, visible focus, responsive layout, and meaningful text alternatives. [W3C text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [W3C non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

The blue and forest focus tokens have calculated contrast ratios of 2.82:1 and 2.67:1 against the dark base background, respectively. These source-pair calculations identify risk below 3:1. Verify rendered focus against its actual adjacent colors before adopting the combinations as shared defaults.

Record owner decisions here for exact colors, typography, asset rights and originals, professional logo usage, per-site imagery, and which appearance behaviors to share. Verify approved choices in each site as they are implemented.
