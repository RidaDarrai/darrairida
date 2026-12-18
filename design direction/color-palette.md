# Color palette

The dark reference is built from near-black surfaces, soft white typography, and small, high-contrast color signals. The second reference uses the same dark foundation with three bright project accents.

Hex values below are sampled from the supplied screenshots and rounded to their nearest practical design values. Anti-aliasing, image compression, and screenshot scaling mean they are representative rather than source-file tokens.

## Extracted dark palette

| Role | Color | Use |
| --- | --- | --- |
| Main background | `#000000` | Page and large dark regions |
| Raised surface | `#080D12` | Section panels and cards |
| Quiet surface | `#111111` | Inactive cells and subtle blocks |
| Main text | `#D8D8D8` | Headlines and primary copy |
| Secondary text | `#858585` | Supporting labels and metadata |
| Fine rules | `#282828` | Separators and chart rules |
| Contribution blue | `#3157FF` | Activity and project signal |
| Pale blue | `#C8D0F8` | Lighter activity levels |
| Signal yellow | `#E0B510` | Build and highlighted metric |
| Signal red | `#E83828` | Streak and secondary project signal |

Use the bright accents sparingly: blue for progress or links, yellow for the primary highlight, and red only for a distinct secondary status. Keep most of each screen black or near-black.

## Suggested light-theme counterpart

The light palette keeps the same neutral structure and recognizable blue, yellow, and red accents. Surfaces invert to warm white, while text and borders become dark enough to stay readable.

| Role | Color | Use |
| --- | --- | --- |
| Main background | `#F4F3EF` | Page background |
| Raised surface | `#FFFFFF` | Cards and section panels |
| Quiet surface | `#EAE9E4` | Inactive cells and secondary blocks |
| Main text | `#15171C` | Headlines and primary copy |
| Secondary text | `#626873` | Supporting labels and metadata |
| Fine rules | `#D7D7D2` | Separators and chart rules |
| Blue accent | `#2448D8` | Links, progress, and focus |
| Pale blue | `#DCE4FF` | Low-intensity chart levels |
| Yellow accent | `#E0B510` | Highlighted metric; pair with dark text |
| Red accent | `#D92F24` | Status or project tile; white text is suitable |

### Suggested CSS tokens

```css
/* Dark */
--page-bg: #000000;
--surface: #080D12;
--surface-muted: #111111;
--text: #D8D8D8;
--text-muted: #858585;
--rule: #282828;
--accent-blue: #3157FF;
--accent-blue-soft: #C8D0F8;
--accent-yellow: #E0B510;
--accent-red: #E83828;

/* Light */
--page-bg: #F4F3EF;
--surface: #FFFFFF;
--surface-muted: #EAE9E4;
--text: #15171C;
--text-muted: #626873;
--rule: #D7D7D2;
--accent-blue: #2448D8;
--accent-blue-soft: #DCE4FF;
--accent-yellow: #E0B510;
--accent-red: #D92F24;
```

## Applied theme tokens

The page uses the palette above as shared CSS variables. The light theme swaps the same roles when the theme toggle is activated; this includes the navigation, skill display, project section, and footer. The blue soft tint also has RGB tokens for translucent accents.

The page-level CSS variables are `--page-bg`, `--surface`, `--surface-muted`, `--text`, `--text-muted`, `--rule`, `--accent-blue`, `--accent-blue-soft`, `--accent-yellow`, and `--accent-red`. The proposed light palette is applied through `:root[data-theme="light"]` in `styles.css`.
